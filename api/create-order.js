import Razorpay from "razorpay";

// Vercel serverless function (Node runtime).
// Requires RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to be set as
// Environment Variables in the Vercel project settings.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(500).json({
      error:
        "Payment gateway is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your Vercel project's Environment Variables, then redeploy.",
    });
  }

  try {
    const amountInPaise = Math.round(Number(req.body?.amount) || 99900); // default ₹999.00
    const instance = new Razorpay({ key_id: keyId, key_secret: keySecret });

    const order = await instance.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `solis_${Date.now()}`,
      notes: {
        purpose: "Site assessment booking fee",
        name: req.body?.name || "",
        phone: req.body?.phone || "",
      },
    });

    return res.status(200).json({ order, keyId });
  } catch (err) {
    console.error("Razorpay order creation failed:", err);
    return res.status(500).json({ error: "Could not create order. Please try again." });
  }
}
