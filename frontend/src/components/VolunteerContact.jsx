import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import API from "@/lib/api";
import { Reveal } from "./Reveal";

const interests = [
  "Education",
  "Healthcare",
  "Leadership",
  "Wherever I'm needed",
];

export default function VolunteerContact() {
  const [vol, setVol] = useState({ name: "", email: "", phone: "", interest: interests[3], message: "" });
  const [volBusy, setVolBusy] = useState(false);
  const [msg, setMsg] = useState({ name: "", email: "", message: "" });
  const [msgBusy, setMsgBusy] = useState(false);

  const submitVolunteer = async (e) => {
    e.preventDefault();
    if (!vol.name.trim() || !vol.email.trim()) {
      toast.error("Name and email are required to volunteer.");
      return;
    }
    setVolBusy(true);
    try {
      await API.post("/volunteers", { ...vol, name: vol.name.trim(), email: vol.email.trim() });
      toast.success("Welcome aboard — we'll be in touch soon.");
      setVol({ name: "", email: "", phone: "", interest: interests[3], message: "" });
    } catch {
      toast.error("Something went wrong — please try again.");
    } finally {
      setVolBusy(false);
    }
  };

  const submitMessage = async (e) => {
    e.preventDefault();
    if (!msg.name.trim() || !msg.email.trim() || !msg.message.trim()) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    setMsgBusy(true);
    try {
      await API.post("/contact", { ...msg, name: msg.name.trim(), email: msg.email.trim() });
      toast.success("Message sent — we read everything.");
      setMsg({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong — please try again.");
    } finally {
      setMsgBusy(false);
    }
  };

  return (
    <section
      data-testid="volunteer-contact-section"
      className="border-t border-border"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-2 lg:gap-24">
        <div id="volunteer" data-testid="volunteer-panel">
          <Reveal>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              Volunteer
            </p>
            <h2 className="mt-8 font-serif text-4xl font-light tracking-tight md:text-6xl">
              Stand <em className="italic text-primary">with</em> us.
            </h2>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-muted-foreground">
              Teach a classroom, staff a clinic, mentor a fellow. Hands on the
              ground change everything.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <form onSubmit={submitVolunteer} data-testid="volunteer-form" className="mt-12 space-y-6">
              <input type="text" placeholder="Full name *" data-testid="volunteer-name-input" value={vol.name} onChange={(e) => setVol({ ...vol, name: e.target.value })} className="field" />
              <input type="email" placeholder="Email *" data-testid="volunteer-email-input" value={vol.email} onChange={(e) => setVol({ ...vol, email: e.target.value })} className="field" />
              <input type="tel" placeholder="Phone (optional)" data-testid="volunteer-phone-input" value={vol.phone} onChange={(e) => setVol({ ...vol, phone: e.target.value })} className="field" />
              <select
                data-testid="volunteer-interest-select"
                value={vol.interest}
                onChange={(e) => setVol({ ...vol, interest: e.target.value })}
                className="field appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23E6E4DF%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[right_0.25rem_center] bg-no-repeat"
              >
                {interests.map((i) => (
                  <option key={i} value={i} className="bg-background text-foreground">
                    {i}
                  </option>
                ))}
              </select>
              <textarea placeholder="How would you like to help? (optional)" rows="2" data-testid="volunteer-message-input" value={vol.message} onChange={(e) => setVol({ ...vol, message: e.target.value })} className="field resize-none" />
              <button type="submit" disabled={volBusy} data-testid="volunteer-submit-button" className="group inline-flex items-center gap-3 rounded-full border border-foreground/30 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:border-primary hover:text-primary disabled:opacity-60">
                {volBusy ? "Joining…" : "Join the work"}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </Reveal>
        </div>

        <div id="contact" data-testid="contact-panel">
          <Reveal>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              Contact
            </p>
            <h2 className="mt-8 font-serif text-4xl font-light tracking-tight md:text-6xl">
              Talk <em className="italic text-primary">to</em> us.
            </h2>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-muted-foreground">
              Partnerships, questions, ideas for the next chapter — we read
              everything and answer what matters.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <form onSubmit={submitMessage} data-testid="contact-form" className="mt-12 space-y-6">
              <input type="text" placeholder="Your name *" data-testid="contact-name-input" value={msg.name} onChange={(e) => setMsg({ ...msg, name: e.target.value })} className="field" />
              <input type="email" placeholder="Email *" data-testid="contact-email-input" value={msg.email} onChange={(e) => setMsg({ ...msg, email: e.target.value })} className="field" />
              <textarea placeholder="Your message *" rows="4" data-testid="contact-message-input" value={msg.message} onChange={(e) => setMsg({ ...msg, message: e.target.value })} className="field resize-none" />
              <button type="submit" disabled={msgBusy} data-testid="contact-submit-button" className="group inline-flex items-center gap-3 rounded-full border border-foreground/30 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:border-primary hover:text-primary disabled:opacity-60">
                {msgBusy ? "Sending…" : "Send message"}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
