import crypto from "crypto";

// Verifies the HMAC SHA256 signature Razorpay returns after checkout,
// so a payment can't be spoofed from the browser.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(500).json({ error: "Payment gateway is not configured yet." });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: "Missing payment details." });
  }

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const isValid = expected === razorpay_signature;

  if (!isValid) {
    return res.status(400).json({ verified: false, error: "Signature mismatch." });
  }

  // At this point you could save the booking to a database, trigger an
  // n8n webhook, or send a confirmation email/WhatsApp message.
  return res.status(200).json({ verified: true });
}
