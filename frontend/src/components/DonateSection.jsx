import { useState } from "react";
import jsPDF from "jspdf";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  Landmark,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import API from "@/lib/api";
import { Reveal } from "./Reveal";

/* Donations are collected via direct bank transfer to ADHAR's official
   Canara Bank account. Donors copy the account details, pay from their
   own banking app, and confirm with the UTR / reference number. */

const BANK = {
  holder: "Association for Awareness Development & Human Rights",
  bank: "Canara Bank",
  branch: "Sowababu Chowk, Lal Bazar, Bettiah, West Champaran, Bihar",
  account: "1433101066535",
  ifsc: "CNRB0001433",
};

const tiers = [
  { amount: 500, label: "School kit", desc: "Books & supplies for one learner" },
  { amount: 1000, label: "Health screening", desc: "A preventive check-up for a family" },
  { amount: 1500, label: "Fellowship share", desc: "Seed a youth leader's project" },
  { amount: 2000, label: "Classroom fund", desc: "Resource a full classroom corner" },
];

const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const PHONE_RE = /^[0-9]{10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Generates an immediate donor acknowledgement PDF.
// This does NOT mark the donation as verified.
const downloadDonorAcknowledgement = (donation) => {
  const pdf = new jsPDF();

  const reference = `ADH-${String(donation.id)
    .slice(0, 8)
    .toUpperCase()}`;

  const donationDate = donation.created_at
    ? new Date(donation.created_at).toLocaleDateString("en-IN")
    : new Date().toLocaleDateString("en-IN");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(19);
  pdf.text("ADHAR", 105, 25, { align: "center" });

  pdf.setFontSize(14);
  pdf.text("DONATION ACKNOWLEDGEMENT", 105, 40, {
    align: "center",
  });

  pdf.setDrawColor(179, 76, 57);
  pdf.line(20, 47, 190, 47);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  pdf.text(`Donor Name: ${donation.name}`, 20, 65);
  pdf.text(`Donation Reference: ${reference}`, 20, 80);
  pdf.text(
    `Donation Amount: Rs. ${Number(donation.amount).toLocaleString("en-IN")}`,
    20,
    95
  );
  pdf.text(`Submission Date: ${donationDate}`, 20, 110);

  pdf.setFont("helvetica", "bold");
  pdf.text("Status: Awaiting Bank Verification", 20, 130);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);

  const notice = pdf.splitTextToSize(
    "Thank you for supporting ADHAR. This document acknowledges submission of your donation details. Your bank transfer is pending verification by ADHAR. This is not confirmation of cleared funds or an official tax receipt.",
    165
  );

  pdf.text(notice, 20, 150);

  pdf.setDrawColor(180, 180, 180);
  pdf.line(20, 185, 190, 185);

  pdf.setFontSize(9);
  pdf.text(
    "Association for Awareness Development & Human Rights",
    105,
    195,
    { align: "center" }
  );

  pdf.save(`${reference}-Acknowledgement.pdf`);
};

export default function DonateSection() {
  const [step, setStep] = useState(1); // 1 details · 2 payment · 3 success
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pan: "",
  });
  const [txn, setTxn] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const selectedAmount = custom ? parseFloat(custom) : amount;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copyText = (text, label) => {
    if (!navigator.clipboard) {
      toast.error("Copy not supported — please copy manually.");
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success(`${label} copied`))
      .catch(() => toast.error("Could not copy — please copy manually."));
  };

  const proceed = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error("Please enter your full name.");
    if (!EMAIL_RE.test(form.email.trim()))
      return toast.error("Please enter a valid email address.");
    if (!PHONE_RE.test(form.phone.trim()))
      return toast.error("Please enter a valid 10-digit mobile number.");
    if (form.address.trim().length < 5)
      return toast.error("Please enter your full address.");
    if (!PAN_RE.test(form.pan.trim().toUpperCase()))
      return toast.error("Please enter a valid PAN (e.g. ABCDE1234F).");
    if (!selectedAmount || selectedAmount <= 0)
      return toast.error("Please choose or enter an amount.");
    setStep(2);
  };

  const confirmPayment = async (e) => {
    e.preventDefault();
    if (txn.trim().length < 4)
      return toast.error("Enter the UPI transaction / reference ID (UTR) from your payment app.");
    setSubmitting(true);
    try {
      const { data } = await API.post("/donations", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        pan: form.pan.trim().toUpperCase(),
        amount: parseFloat(selectedAmount),
        txn_id: txn.trim(),
      });
      setResult(data);
      setStep(3);
      toast.success("Donation details submitted. Thank you!");
    } catch (err) {
      const msg = err?.response?.data?.detail;
      toast.error(
        typeof msg === "string"
          ? msg
          : "Something went wrong — please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setCustom("");
    setTxn("");
    setForm({ name: "", email: "", phone: "", address: "", pan: "" });
    setResult(null);
  };

  return (
    <section id="donate" data-testid="donate-section" className="border-t border-border">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              Donate now
            </p>
            <h2 className="mt-8 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
              Fuel the <em className="italic text-primary">work</em>.
            </h2>
            <p className="mt-8 max-w-md text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              Every gift becomes a book in a small hand, a screening in a
              village square, a fellowship in a young leader's name. Choose an
              amount — watch what it becomes.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <ul className="mt-12 space-y-0 divide-y divide-border border-y border-border">
              {tiers.map((t) => (
                <li key={t.amount} className="flex items-baseline gap-6 py-5">
                  <span className="font-serif text-3xl font-light text-primary">
                    ₹{t.amount}
                  </span>
                  <span className="text-sm font-light text-muted-foreground">
                    {t.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/60">
              Illustrative equivalencies — your gift funds where it's needed most.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-10 flex items-start gap-3 text-xs font-light leading-relaxed text-muted-foreground/80">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Your details are stored securely and used only for receipting and
              compliance. PAN is required for donation receipts.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            {step === 3 && result ? (
              <div
                data-testid="donation-success-panel"
                className="flex h-full flex-col items-start justify-center border border-primary/40 bg-muted/40 p-10 md:p-14"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
                  <Check className="h-7 w-7 text-primary-foreground" />
                </span>
                <h3 className="mt-8 font-serif text-4xl font-light tracking-tight md:text-5xl">
                  Details submitted.
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
                  Thank you {result.name}. Your submitted contribution of{" "}
                  <span className="font-semibold text-foreground">₹{result.amount}</span>{" "}
                  has been submitted for verification.
                </p>
                <div className="mt-8 w-full border border-border bg-background/60 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Donation reference
                  </p>
                  <p
                    data-testid="donation-reference"
                    className="mt-2 font-serif text-2xl tracking-tight text-primary"
                  >
                    ADH-{String(result.id).slice(0, 8).toUpperCase()}
                  </p>
                  <p className="mt-2 text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                    Status: {result.status === "pending_verification" ? "Awaiting bank verification" : result.status}
                  </p>
                </div>
                <p className="mt-6 flex items-start gap-3 text-xs font-light leading-relaxed text-muted-foreground">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  Our team must verify the transfer against the bank statement before a receipt can be issued. Please retain your transaction reference.
                </p>
               <div className="mt-6 w-full space-y-3">

  <p className="border border-border bg-background/60 p-4 text-xs leading-relaxed text-muted-foreground">
    Your donation acknowledgement is ready to download.
    The bank transfer is still awaiting verification.
    Your final verified receipt will be available after
    Admin verification(Made by Yash Raj).
<<<<<<< HEAD

=======
>>>>>>> ae194a5 (Update donation section)
  </p>

  <button
    type="button"
    onClick={() => downloadDonorAcknowledgement(result)}
    className="flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
  >
    Download Donation Acknowledgement
  </button>

</div>
                <button
                  onClick={reset}
                  data-testid="donation-give-again-button"
                  className="mt-4 rounded-full border border-border px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  Donate again
                </button>
              </div>
            ) : step === 2 ? (
              <form
                onSubmit={confirmPayment}
                data-testid="donation-payment-form"
                className="border border-border bg-muted/30 p-8 md:p-12"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    Step 2 — Bank transfer
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    data-testid="donation-back-button"
                    className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                </div>

                <p className="mt-6 font-serif text-3xl font-light tracking-tight md:text-4xl">
                  Transfer{" "}
                  <em className="italic text-primary">₹{selectedAmount}</em> to
                  our account.
                </p>

                <div
                  data-testid="donate-bank-details"
                  className="mt-8 border border-border bg-background/60"
                >
                  <div className="flex items-center gap-3 border-b border-border px-6 py-3.5">
                    <Landmark className="h-4 w-4 text-primary" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                      ADHAR — official account details
                    </p>
                  </div>
                  <div className="divide-y divide-border">
                    <div className="flex items-center justify-between gap-4 px-6 py-3.5">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                        Account holder
                      </p>
                      <p className="text-right text-sm font-normal text-foreground">
                        {BANK.holder}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-6 py-3.5">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                        Bank
                      </p>
                      <p className="text-right text-sm font-normal text-foreground">
                        {BANK.bank}
                      </p>
                    </div>
                    <div className="flex items-start justify-between gap-4 px-6 py-3.5">
                      <p className="pt-0.5 text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                        Branch
                      </p>
                      <p className="text-right text-sm font-normal leading-relaxed text-foreground">
                        {BANK.branch}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-6 py-3.5">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                        Account number
                      </p>
                      <button
                        type="button"
                        onClick={() => copyText(BANK.account, "Account number")}
                        data-testid="bank-copy-account"
                        className="flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
                      >
                        {BANK.account}
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-6 py-3.5">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground">
                        IFSC code
                      </p>
                      <button
                        type="button"
                        onClick={() => copyText(BANK.ifsc, "IFSC code")}
                        data-testid="bank-copy-ifsc"
                        className="flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
                      >
                        {BANK.ifsc}
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <ol className="mt-8 space-y-3">
                  {[
                    {
                      icon: Landmark,
                      text: `Open your banking app and transfer ₹${selectedAmount} via NEFT / IMPS — or any UPI — to the account above.`,
                    },
                    {
                      icon: Smartphone,
                      text: "After paying, your app shows a UTR / reference number — copy it.",
                    },
                    {
                      icon: BadgeCheck,
                      text: "Paste it below — that ID becomes your donation reference on our records.",
                    },
                  ].map((s, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm font-light leading-relaxed text-muted-foreground"
                    >
                      <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {s.text}
                    </li>
                  ))}
                </ol>

                <input
                  type="text"
                  placeholder="UPI transaction ID (UTR) *"
                  data-testid="donate-txn-input"
                  value={txn}
                  onChange={(e) => setTxn(e.target.value)}
                  className="field mt-8"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  data-testid="donate-confirm-button"
                  className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
                >
                  {submitting ? "Recording…" : "I've paid — confirm donation"}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground/60">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Money goes directly to ADHAR's official Canara Bank account
                </p>
              </form>
            ) : (
              <form
                onSubmit={proceed}
                data-testid="donation-form"
                className="border border-border bg-muted/30 p-8 md:p-12"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    Step 1 — Your details
                  </p>
                  <span className="text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/60">
                    Secure · Encrypted
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                  Choose an amount
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {tiers.map((t) => (
                    <button
                      key={t.amount}
                      type="button"
                      data-testid={`donation-amount-${t.amount}`}
                      onClick={() => {
                        setAmount(t.amount);
                        setCustom("");
                      }}
                      className={`border p-4 text-left transition-colors duration-300 ${
                        !custom && amount === t.amount
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-foreground/40"
                      }`}
                    >
                      <span className="font-serif text-2xl font-light">₹{t.amount}</span>
                      <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        {t.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Custom amount (₹)"
                    data-testid="donation-custom-amount-input"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    className="field"
                  />
                </div>

                <div className="mt-8 space-y-6">
                  <input
                    type="text"
                    placeholder="Full name *"
                    data-testid="donate-name-input"
                    value={form.name}
                    onChange={set("name")}
                    className="field"
                  />
                  <input
                    type="email"
                    placeholder="Email *"
                    data-testid="donate-email-input"
                    value={form.email}
                    onChange={set("email")}
                    className="field"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength="10"
                    placeholder="Mobile number (10 digits) *"
                    data-testid="donate-phone-input"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
                    }
                    className="field"
                  />
                  <textarea
                    placeholder="Full address *"
                    rows="2"
                    data-testid="donate-address-input"
                    value={form.address}
                    onChange={set("address")}
                    className="field resize-none"
                  />
                  <input
                    type="text"
                    maxLength="10"
                    placeholder="PAN number (e.g. ABCDE1234F) *"
                    data-testid="donate-pan-input"
                    value={form.pan}
                    onChange={(e) =>
                      setForm({ ...form, pan: e.target.value.toUpperCase() })
                    }
                    className="field"
                  />
                </div>

                <button
                  type="submit"
                  data-testid="donate-continue-button"
                  className="group mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
                >
                  Proceed to payment
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] font-light uppercase tracking-[0.18em] text-muted-foreground/60">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Your information is used only for receipts &amp; compliance
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
