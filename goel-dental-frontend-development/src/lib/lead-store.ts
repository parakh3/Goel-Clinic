import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export type LeadType =
  | "appointment"
  | "quick_call"
  | "contact"
  | "video_consult"
  | "fee_guide"
  | "offer_unlock"
  | "estimator_unlock"
  | "custom_quote"
  | "voucher_unlock";
export type LeadStatus = "new" | "contacted" | "confirmed" | "archived";

export interface LeadRecord {
  id: string;
  referenceCode: string;
  type: LeadType;
  status: LeadStatus;
  name: string;
  phone: string;
  email?: string;
  country?: string;
  concern?: string;
  preferredDate?: string;
  preferredTime?: string;
  platform?: string;
  travelWindow?: string;
  notes?: string;
  pagePath?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  ipMasked: string;
  createdAt: string;
}

const PRIMARY_FILE = process.env.LEADS_FILE_PATH
  ? path.resolve(process.env.LEADS_FILE_PATH)
  : path.join(process.cwd(), "data", "leads.ndjson");
const FALLBACK_FILE = "/tmp/goel-dental-leads.ndjson";
const REDIS_LIST_KEY = "goel:leads";

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function redisCommand<T>(command: unknown[]): Promise<T | null> {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: T };
  return data.result ?? null;
}

async function resolveStoragePath(): Promise<string> {
  try {
    await fs.mkdir(path.dirname(PRIMARY_FILE), { recursive: true });
    await fs.access(path.dirname(PRIMARY_FILE), fs.constants.W_OK);
    return PRIMARY_FILE;
  } catch {
    return FALLBACK_FILE;
  }
}

export function maskIp(ip: string): string {
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) return `${parts[0]}.${parts[1]}.x.x`;
  }
  if (ip.includes(":")) {
    return `${ip.split(":").slice(0, 3).join(":")}::`;
  }
  return "masked";
}

export async function saveLead(
  input: Omit<LeadRecord, "id" | "status" | "createdAt">
): Promise<LeadRecord> {
  const record: LeadRecord = {
    ...input,
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  const serialized = JSON.stringify(record);

  if (getRedisConfig()) {
    try {
      await redisCommand(["LPUSH", REDIS_LIST_KEY, serialized]);
      return record;
    } catch {
      // Fall through to local file store if Redis temporarily fails
    }
  }

  const line = `${serialized}\n`;
  const target = await resolveStoragePath();

  try {
    await fs.appendFile(target, line, { encoding: "utf8", mode: 0o600 });
  } catch {
    if (target !== FALLBACK_FILE) {
      await fs.appendFile(FALLBACK_FILE, line, { encoding: "utf8", mode: 0o600 });
    }
  }

  return record;
}

export async function listLeads(): Promise<LeadRecord[]> {
  if (getRedisConfig()) {
    try {
      const items = await redisCommand<string[]>(["LRANGE", REDIS_LIST_KEY, "0", "499"]);
      if (Array.isArray(items)) {
        return items
          .map((raw) => {
            try {
              return JSON.parse(raw) as LeadRecord;
            } catch {
              return null;
            }
          })
          .filter((item): item is LeadRecord => Boolean(item && typeof item.id === "string"))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    } catch {
      // Fallback to file read
    }
  }

  const filesToRead = PRIMARY_FILE === FALLBACK_FILE ? [PRIMARY_FILE] : [PRIMARY_FILE, FALLBACK_FILE];
  const byId = new Map<string, LeadRecord>();

  for (const filePath of filesToRead) {
    try {
      const content = await fs.readFile(filePath, "utf8");
      for (const rawLine of content.split("\n")) {
        const line = rawLine.trim();
        if (!line) continue;
        try {
          const parsed = JSON.parse(line) as LeadRecord;
          if (parsed && typeof parsed.id === "string") {
            byId.set(parsed.id, parsed);
          }
        } catch {
          // Skip malformed lines safely
        }
      }
    } catch {
      // File may not exist yet
    }
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<LeadRecord | null> {
  if (getRedisConfig()) {
    try {
      const items = await redisCommand<string[]>(["LRANGE", REDIS_LIST_KEY, "0", "499"]);
      if (Array.isArray(items)) {
        for (let idx = 0; idx < items.length; idx++) {
          try {
            const parsed = JSON.parse(items[idx]) as LeadRecord;
            if (parsed.id === id) {
              const updated = { ...parsed, status };
              await redisCommand(["LSET", REDIS_LIST_KEY, String(idx), JSON.stringify(updated)]);
              return updated;
            }
          } catch {
            // Skip malformed entry
          }
        }
        return null;
      }
    } catch {
      // Fallback to file update
    }
  }

  const all = await listLeads();
  const targetRecord = all.find((item) => item.id === id);
  if (!targetRecord) return null;

  const updated = all.map((item) => (item.id === id ? { ...item, status } : item));
  const serialized = updated.map((item) => JSON.stringify(item)).join("\n") + "\n";

  const target = await resolveStoragePath();
  await fs.writeFile(target, serialized, { encoding: "utf8", mode: 0o600 });
  return { ...targetRecord, status };
}

/**
 * Lightweight read-only keep-alive check (zero fake leads, zero data exposed).
 * Uses LLEN rather than PING so Upstash treats it as real database activity.
 */
export async function pingLeadStore(): Promise<"redis" | "file" | "error"> {
  if (!getRedisConfig()) return "file";
  try {
    const count = await redisCommand<number>(["LLEN", REDIS_LIST_KEY]);
    return typeof count === "number" ? "redis" : "error";
  } catch {
    return "error";
  }
}
