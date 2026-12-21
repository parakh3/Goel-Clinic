"use client";

import { useState } from "react";
import { Download, Loader2, Lock, LogOut, MessageCircle, Phone, RefreshCw, Search } from "lucide-react";
import type { LeadRecord, LeadStatus, LeadType } from "@/lib/lead-store";
import { escapeCsvCell } from "@/lib/validation";

interface LeadsDashboardProps {
  initialAuthenticated: boolean;
  isConfigured: boolean;
  initialLeads: LeadRecord[];
}

const TYPE_LABELS: Record<LeadType, string> = {
  appointment: "Appointment",
  quick_call: "Quick Call",
  contact: "Contact Us",
  video_consult: "Video Consult",
  fee_guide: "Fee Guide",
  offer_unlock: "Offer Unlock",
  estimator_unlock: "Estimator Unlock",
  custom_quote: "Custom Quote",
  voucher_unlock: "Voucher Unlock",
};

export function LeadsDashboard({
  initialAuthenticated,
  isConfigured,
  initialLeads,
}: LeadsDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [filterType, setFilterType] = useState<"all" | LeadType>("all");
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchLeads = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { ok?: boolean; leads?: LeadRecord[] };
      if (data.ok && Array.isArray(data.leads)) {
        setLeads(data.leads);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error ?? "Login failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await fetchLeads();
    } catch {
      setAuthError("Network error while logging in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    setAuthenticated(false);
    setLeads([]);
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  };

  const exportCsv = () => {
    const headers = [
      "Reference",
      "Type",
      "Status",
      "Name",
      "Phone",
      "Email",
      "Concern",
      "Date",
      "Time",
      "Notes",
      "Page",
      "UTM Source",
      "Created At (IST)",
    ];
    const rows = filteredLeads.map((l) => [
      l.referenceCode,
      TYPE_LABELS[l.type],
      l.status,
      l.name,
      l.phone,
      l.email ?? "",
      l.concern ?? "",
      l.preferredDate ?? "",
      l.preferredTime ?? "",
      l.notes ?? "",
      l.pagePath ?? "",
      l.utmSource ?? "",
      new Date(l.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `goel-dental-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isConfigured) {
    return (
      <div className="gd-card" style={{ maxWidth: 640, marginInline: "auto" }}>
        <span className="eyebrow">
          <Lock size={13} /> ADMIN SETUP REQUIRED
        </span>
        <h2 style={{ font: "700 22px var(--heading)", margin: "10px 0 8px" }}>
          Set ADMIN_DASHBOARD_PASSWORD in your environment variables
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>
          For security, the Clinic Leads Dashboard stays locked until <code>ADMIN_DASHBOARD_PASSWORD</code> (minimum 8
          characters) is configured in your hosting environment (<code>.env.local</code>, Vercel, or Hostinger). You can
          also set <code>RESEND_API_KEY</code> + <code>CLINIC_NOTIFY_EMAIL</code> or <code>LEAD_WEBHOOK_URL</code> for
          instant email / Google Sheets delivery.
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <form
        onSubmit={handleLogin}
        className="gd-form-card"
        style={{ maxWidth: 440, marginInline: "auto" }}
      >
        <div className="gd-form-header">
          <span className="eyebrow">
            <Lock size={13} /> GOEL DENTAL FRONT DESK
          </span>
          <h3>Clinic Leads Sign In</h3>
          <p>Protected access for Goel Dental Malviya Nagar staff to review appointment and enquiry submissions.</p>
        </div>
        <label className="gd-field">
          <span>Admin Password *</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter clinic dashboard password"
          />
        </label>
        {authError && (
          <p className="gd-form-error" role="alert">
            {authError}
          </p>
        )}
        <button type="submit" disabled={authLoading} className="button button-primary gd-modal-submit">
          {authLoading ? (
            <>
              <Loader2 size={16} className="gd-spin" /> Signing In...
            </>
          ) : (
            "Open Leads Dashboard"
          )}
        </button>
      </form>
    );
  }

  const q = query.trim().toLowerCase();
  const filteredLeads = leads.filter((l) => {
    const matchesType = filterType === "all" || l.type === filterType;
    const matchesQuery =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q) ||
      l.referenceCode.toLowerCase().includes(q) ||
      (l.concern ?? "").toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  const newCount = leads.filter((l) => l.status === "new").length;
  const apptCount = leads.filter((l) => l.type === "appointment").length;
  const videoCount = leads.filter((l) => l.type === "video_consult").length;

  return (
    <div style={{ display: "grid", gap: 22 }}>
      <div className="gd-grid-3">
        <div className="gd-card">
          <span className="eyebrow">TOTAL SUBMISSIONS</span>
          <strong style={{ display: "block", font: "800 32px var(--heading)", marginTop: 6 }}>{leads.length}</strong>
          <small style={{ color: "var(--muted)" }}>{newCount} awaiting callback</small>
        </div>
        <div className="gd-card">
          <span className="eyebrow">APPOINTMENTS</span>
          <strong style={{ display: "block", font: "800 32px var(--heading)", marginTop: 6 }}>{apptCount}</strong>
          <small style={{ color: "var(--muted)" }}>Direct Clinic Scheduler</small>
        </div>
        <div className="gd-card">
          <span className="eyebrow">VIDEO &amp; FEE LEADS</span>
          <strong style={{ display: "block", font: "800 32px var(--heading)", marginTop: 6 }}>
            {videoCount + leads.filter((l) => l.type === "fee_guide" || l.type === "offer_unlock").length}
          </strong>
          <small style={{ color: "var(--muted)" }}>{videoCount} International Video Pre-Consults</small>
        </div>
      </div>

      <div className="gd-directory-toolbar">
        <div className="filter-pills">
          {(
            [
              ["all", "All"],
              ["appointment", "Appointments"],
              ["quick_call", "Quick Calls"],
              ["contact", "Contact Us"],
              ["video_consult", "Video Consults"],
              ["fee_guide", "Fee Guide"],
              ["offer_unlock", "Offers"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill${filterType === key ? " active" : ""}`}
              onClick={() => setFilterType(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <label className="gd-search-box">
            <Search size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone, ref..."
            />
          </label>
          <button type="button" className="button button-outline" onClick={fetchLeads} disabled={refreshing}>
            <RefreshCw size={15} className={refreshing ? "gd-spin" : undefined} /> Refresh
          </button>
          <button type="button" className="button button-primary" onClick={exportCsv}>
            <Download size={15} /> Export CSV
          </button>
          <button type="button" className="button button-outline" onClick={handleLogout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {filteredLeads.length === 0 ? (
        <div className="gd-card">
          <p>No patient submissions recorded yet for this filter.</p>
        </div>
      ) : (
        <div className="fee-table-wrap">
          <table className="fee-table">
            <thead>
              <tr>
                <th>Ref &amp; Time (IST)</th>
                <th>Type</th>
                <th>Patient</th>
                <th>Concern / Slot</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => {
                const digitsOnly = lead.phone.replace(/\D/g, "");
                return (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.referenceCode}</strong>
                      <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                        {new Date(lead.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                      </div>
                    </td>
                    <td>{TYPE_LABELS[lead.type]}</td>
                    <td>
                      <strong>{lead.name}</strong>
                      <div style={{ fontSize: 12.5 }}>{lead.phone}</div>
                      {lead.email && <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{lead.email}</div>}
                    </td>
                    <td>
                      <div>{lead.concern || "—"}</div>
                      {lead.preferredDate && (
                        <div style={{ fontSize: 12, color: "var(--primary-dark)", fontWeight: 700 }}>
                          {lead.preferredDate} · {lead.preferredTime}
                        </div>
                      )}
                      {lead.notes && (
                        <div style={{ fontSize: 12, color: "var(--muted)", maxWidth: 260 }}>{lead.notes}</div>
                      )}
                      {lead.utmSource && (
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>Source: {lead.utmSource}</div>
                      )}
                    </td>
                    <td>
                      <select
                        aria-label={`Status for ${lead.name}`}
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "1px solid #d5c8bc",
                          background: "#fff",
                          fontSize: 12.5,
                          fontWeight: 600,
                        }}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <a href={`tel:+${digitsOnly}`} className="button button-outline" style={{ minHeight: 34, padding: "0 10px" }}>
                          <Phone size={13} /> Call
                        </a>
                        <a
                          href={`https://wa.me/${digitsOnly}?text=${encodeURIComponent(
                            `Hi ${lead.name}, this is Goel Dental Malviya Nagar regarding your enquiry (${lead.referenceCode}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button button-primary"
                          style={{ minHeight: 34, padding: "0 10px" }}
                        >
                          <MessageCircle size={13} /> WhatsApp
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

