const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateDonation(b = {}) {
  if (!b.name || b.name.trim().length < 1 || b.name.trim().length > 120)
    return "Full name is required (max 120 characters).";
  if (!b.email || b.email.trim().length < 5 || b.email.trim().length > 200 || !EMAIL_RE.test(b.email.trim()))
    return "A valid email is required.";
  if (!b.phone || !/^\d{10,15}$/.test(b.phone.trim()))
    return "Mobile number must contain 10-15 digits.";
  if (!b.address || b.address.trim().length < 5 || b.address.trim().length > 500)
    return "Full address is required (max 500 characters).";
  if (!b.pan || !PAN_RE.test((b.pan || "").trim().toUpperCase()))
    return "PAN must match the format ABCDE1234F.";
  const amount = Number(b.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000)
    return "Amount must be greater than 0.";
  if (!b.txn_id || b.txn_id.trim().length < 4 || b.txn_id.trim().length > 60)
    return "The UTR / transaction reference is required.";
  if ((b.fund || "general").length > 60) return "Fund name is too long.";
  if (b.message && b.message.length > 1000) return "Message is too long (max 1000 characters).";
  return null;
}

export function validateVolunteer(b = {}) {
  if (!b.name || b.name.trim().length < 1 || b.name.trim().length > 120)
    return "Full name is required (max 120 characters).";
  if (!b.email || b.email.trim().length < 3 || b.email.trim().length > 200 || !EMAIL_RE.test(b.email.trim()))
    return "A valid email is required.";
  if (b.phone && b.phone.length > 40) return "Phone number is too long.";
  if ((b.interest || "general").length > 60) return "Interest is too long.";
  if (b.message && b.message.length > 1000) return "Message is too long (max 1000 characters).";
  return null;
}

export function validateContact(b = {}) {
  if (!b.name || b.name.trim().length < 1 || b.name.trim().length > 120)
    return "Full name is required (max 120 characters).";
  if (!b.email || b.email.trim().length < 3 || b.email.trim().length > 200 || !EMAIL_RE.test(b.email.trim()))
    return "A valid email is required.";
  if (!b.message || b.message.trim().length < 1 || b.message.length > 2000)
    return "Message is required (max 2000 characters).";
  return null;
}
