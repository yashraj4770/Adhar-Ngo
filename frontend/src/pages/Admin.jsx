import { useEffect, useState } from "react";
import { ArrowLeft, Download, Inbox, LogOut } from "lucide-react";
import { toast } from "sonner";
import AdharLogo from "@/components/AdharLogo";
import API from "@/lib/api";

const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);

const dateFmt = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
};

const EmptyState = ({ text }) => (
  <div
    data-testid="admin-empty-state"
    className="flex items-center gap-3 py-12 text-sm font-light text-muted-foreground"
  >
    <Inbox className="h-4 w-4 shrink-0 text-muted-foreground/60" />
    {text}
  </div>
);

const StatCell = ({ value, label, testid }) => (
  <div data-testid={testid} className="border-r border-border py-10 pr-6 last:border-r-0">
    <p className="font-serif text-3xl font-light tracking-tight md:text-5xl">{value}</p>
    <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
      {label}
    </p>
  </div>
);

export default function Admin() {
  const [passcode, setPasscode] = useState(
    sessionStorage.getItem("adhar_admin_passcode") || ""
  );
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reportList, setReportList] = useState([]);
  const [reportTitle, setReportTitle] = useState("");
  const [reportFile, setReportFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const loadReports = async () => {
    try {
      const { data: list } = await API.get("/reports");
      setReportList(list);
    } catch {
      /* dashboard still works if reports fail */
    }
  };

  const uploadReport = async (e) => {
    e.preventDefault();
    if (!reportFile) {
      toast.error("Choose a PDF file first.");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", reportFile);
      fd.append("title", reportTitle);
      await API.post("/admin/reports", fd, {
        headers: {
          "X-Admin-Passcode": passcode,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Report uploaded and live on the site.");
      setReportTitle("");
      setReportFile(null);
      document.getElementById("admin-report-file").value = "";
      await loadReports();
    } catch (err) {
      const msg = err?.response?.data?.detail || "Upload failed — try again.";
      toast.error(String(msg));
    } finally {
      setUploading(false);
    }
  };

  const deleteReport = async (id) => {
    try {
      await API.delete(`/admin/reports/${id}`, {
        headers: { "X-Admin-Passcode": passcode },
      });
      toast.success("Report removed from the site.");
      await loadReports();
    } catch {
      toast.error("Could not remove — try again.");
    }
  };

  const exportCsv = async (type) => {
    try {
      const res = await API.get(`/admin/export?type=${type}`, {
        headers: { "X-Admin-Passcode": passcode },
        responseType: "blob",
      });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `adhar-${type}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Spreadsheet downloaded.");
    } catch {
      toast.error("Export failed — try again.");
    }
  };

  const verifyDonation = async (id) => {
    const confirmed = window.confirm(
      "Have you independently confirmed this transaction in the organisation's bank statement? Only continue if the funds have been received."
    );
    if (!confirmed) return;
    try {
      await API.patch(`/admin/donations/${id}/verify`, {}, {
        headers: { "X-Admin-Passcode": passcode },
      });
      toast.success("Donation marked as verified. Confirm the bank credit before doing this.");
      await load(passcode);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not verify this donation.");
    }
  };

  const downloadReceipt = async (id) => {
    try {
      const response = await API.get(`/admin/donations/${id}/receipt`, {
        headers: { "X-Admin-Passcode": passcode },
        responseType: "blob",
      });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ADH-Receipt-${String(id).slice(0, 8).toUpperCase()}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Receipt could not be generated.");
    }
  };

  const load = async (pass) => {
    setBusy(true);
    setError("");
    try {
      const { data: d } = await API.get("/admin/overview", {
        headers: { "X-Admin-Passcode": pass },
      });
      setData(d);
      setPasscode(pass);
      sessionStorage.setItem("adhar_admin_passcode", pass);
      loadReports();
    } catch (err) {
      setError(err?.response?.data?.detail || "That passcode didn't work — please try again.");
      setData(null);
      setPasscode("");
      sessionStorage.removeItem("adhar_admin_passcode");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (passcode) load(passcode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signOut = () => {
    sessionStorage.removeItem("adhar_admin_passcode");
    setPasscode("");
    setData(null);
    setInput("");
  };

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <form
          data-testid="admin-login-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) load(input.trim());
          }}
          className="w-full max-w-md border border-border bg-muted/30 p-10 md:p-14"
        >
          <span className="flex h-16 w-16 items-center justify-center">
            <img
              src="https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/1ji2oa3b_WhatsApp%20Image%202026-09-29%20at%2017.47.31.jpeg"
              alt="ADHAR logo"
              data-testid="admin-logo-image"
              className="h-28 w-28 object-contain mix-blend-multiply"
            />
          </span>
          <h1 className="mt-8 font-serif text-4xl font-light tracking-tight">
            Team access.
          </h1>
          <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
            Enter the team passcode to view pledges, volunteers and messages
            for ADHAR.
          </p>
          <input
            type="password"
            data-testid="admin-passcode-input"
            placeholder="Passcode"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="field mt-8"
          />
          {error && (
            <p className="mt-4 text-sm text-primary" data-testid="admin-error">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            data-testid="admin-login-button"
            className="mt-8 w-full rounded-full bg-primary px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
          >
            {busy ? "Checking…" : "Unlock dashboard"}
          </button>
          <a
            href="/"
            data-testid="admin-back-link"
            className="mt-6 flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </a>
        </form>
      </main>
    );
  }

  const { summary, donations, volunteers, messages } = data;

  return (
    <main
      data-testid="admin-dashboard"
      className="mx-auto min-h-screen max-w-[1400px] px-6 py-16 md:px-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
            ADHAR — Internal
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light tracking-tight md:text-6xl">
            Impact dashboard
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          <a
            href="/"
            data-testid="admin-back-link-top"
            className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Site
          </a>
          <button
            onClick={signOut}
            data-testid="admin-signout-button"
            className="flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </div>

      <div
        className="mt-14 grid grid-cols-2 border-y border-border md:grid-cols-4"
        data-testid="admin-summary"
      >
        <StatCell
          value={summary.supporters.toLocaleString()}
          label="Pledges recorded"
          testid="admin-stat-pledges"
        />
        <StatCell
          value={money(summary.pledged_total)}
          label="Pledged total"
          testid="admin-stat-total"
        />
        <StatCell
          value={summary.volunteers.toLocaleString()}
          label="Volunteers"
          testid="admin-stat-volunteers"
        />
        <StatCell
          value={summary.messages.toLocaleString()}
          label="Messages"
          testid="admin-stat-messages"
        />
      </div>

      <section className="mt-16" data-testid="admin-reports-panel">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Reports & documents
          </h2>
          <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground/60">
            Uploaded PDFs go live under Stories → Read the reports
          </p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={uploadReport}
            data-testid="admin-report-upload-form"
            className="border border-border bg-muted/30 p-7 md:p-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Upload a PDF
            </p>
            <input
              type="text"
              placeholder="Report title (e.g. Annual Report 2025–26)"
              data-testid="admin-report-title-input"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              className="field mt-6"
            />
            <input
              type="file"
              id="admin-report-file"
              accept="application/pdf,.pdf"
              data-testid="admin-report-file-input"
              onChange={(e) => setReportFile(e.target.files[0] || null)}
              className="mt-6 block w-full cursor-pointer text-sm font-light text-muted-foreground file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary file:px-5 file:py-2 file:text-[10px] file:font-semibold file:uppercase file:tracking-[0.2em] file:text-primary-foreground hover:file:opacity-90"
            />
            <button
              type="submit"
              disabled={uploading}
              data-testid="admin-upload-button"
              className="mt-8 w-full rounded-full bg-primary px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
            >
              {uploading ? "Uploading…" : "Upload report"}
            </button>
          </form>

          <div
            className="border border-border bg-muted/30 p-7 md:p-8"
            data-testid="admin-reports-list"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Live on the site ({reportList.length})
            </p>
            <div className="mt-4 divide-y divide-border">
              {reportList.length === 0 && (
                <p className="py-6 text-sm font-light text-muted-foreground">
                  No uploaded reports yet — the four starter reports are built
                  in.
                </p>
              )}
              {reportList.map((r) => (
                <div
                  key={r.id}
                  data-testid="admin-report-row"
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="text-sm font-medium">{r.title}</p>
                    <p className="mt-1 text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                      {typeof r.size === "number"
                        ? r.size > 1048576
                          ? `${(r.size / 1048576).toFixed(1)} MB`
                          : `${Math.max(1, Math.round(r.size / 1024))} KB`
                        : r.size}{" "}
                      · {dateFmt(r.created_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <a
                      href={`${API.defaults.baseURL}/reports/${r.id}/download`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="admin-report-view"
                      className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary hover:underline"
                    >
                      View
                    </a>
                    <button
                      onClick={() => deleteReport(r.id)}
                      data-testid="admin-report-delete"
                      className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16" data-testid="admin-pledges-panel">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Pledges
          </h2>
          <button
            onClick={() => exportCsv("donations")}
            data-testid="export-donations-button"
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {donations.length === 0 && (
            <EmptyState text="No pledges yet — the moment someone gives on the site, it appears here." />
          )}
          {donations.map((d) => (
            <div
              key={d.id}
              data-testid="admin-pledge-row"
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5"
            >
              <div className="min-w-[200px]">
                <p className="text-sm font-medium">{d.name}</p>
                {d.email && (
                  <p className="mt-1 text-xs font-light text-muted-foreground">
                    {d.email}
                  </p>
                )}
              </div>
              {d.message && (
                <p className="max-w-md flex-1 text-sm font-light italic text-muted-foreground">
                  "{d.message}"
                </p>
              )}
              <div className="text-right">
                <p className="font-serif text-2xl font-light text-primary">
                  {money(d.amount)}
                </p>
                <p className="mt-1 text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                  {dateFmt(d.created_at)} · {String(d.status || "pending_verification").replaceAll("_", " ")}
                </p>
                <div className="mt-3 flex flex-wrap justify-end gap-3">
                  {d.status !== "verified" ? (
                    <button
                      type="button"
                      onClick={() => verifyDonation(d.id)}
                      className="rounded-full border border-primary/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary hover:bg-primary/5"
                    >
                      Mark verified
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => downloadReceipt(d.id)}
                      className="rounded-full border border-border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] hover:border-primary hover:text-primary"
                    >
                      Download receipt
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16" data-testid="admin-volunteers-panel">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Volunteers
          </h2>
          <button
            onClick={() => exportCsv("volunteers")}
            data-testid="export-volunteers-button"
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {volunteers.length === 0 && (
            <EmptyState text="No volunteers yet — sign-ups from the site land here." />
          )}
          {volunteers.map((v) => (
            <div
              key={v.id}
              data-testid="admin-volunteer-row"
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5"
            >
              <div className="min-w-[200px]">
                <p className="text-sm font-medium">{v.name}</p>
                {v.email && (
                  <p className="mt-1 text-xs font-light text-muted-foreground">
                    {v.email}
                    {v.phone ? ` · ${v.phone}` : ""}
                  </p>
                )}
              </div>
              <span className="rounded-full border border-primary/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                {v.interest}
              </span>
              {v.message && (
                <p className="max-w-md flex-1 text-sm font-light italic text-muted-foreground">
                  "{v.message}"
                </p>
              )}
              <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                {dateFmt(v.created_at)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 pb-24" data-testid="admin-messages-panel">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Messages
          </h2>
          <button
            onClick={() => exportCsv("messages")}
            data-testid="export-messages-button"
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {messages.length === 0 && (
            <EmptyState text="No messages yet — contact-form notes arrive here." />
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              data-testid="admin-message-row"
              className="border border-border bg-muted/30 p-6 md:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-sm font-medium">
                  {m.name}{" "}
                  <span className="ml-2 text-xs font-light text-muted-foreground">
                    {m.email}
                  </span>
                </p>
                <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                  {dateFmt(m.created_at)}
                </p>
              </div>
              <p className="mt-4 font-serif text-lg font-light italic leading-snug text-foreground/90">
                "{m.message}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
