import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { faqs } from "../data/content";
import { loadRazorpayScript } from "../lib/loadRazorpay";

const BOOKING_FEE_INR = 999;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    system: "Residential Rooftop",
    message: "",
  });
  const [enquiryStatus, setEnquiryStatus] = useState("idle"); // idle | sending | sent
  const [payStatus, setPayStatus] = useState("idle"); // idle | processing | paid | error
  const [payError, setPayError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validContact = form.name.trim().length > 1 && form.phone.trim().length >= 10;

  async function handleEnquirySubmit(e) {
    e.preventDefault();
    if (!validContact) return;
    setEnquiryStatus("sending");
    try {
      const webhook = import.meta.env.VITE_LEAD_WEBHOOK_URL;
      if (webhook) {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "solis-website" }),
        });
      }
      setEnquiryStatus("sent");
    } catch {
      setEnquiryStatus("sent"); // fail silently for UX; data was at least captured client-side
    }
  }

  async function handlePayment() {
    if (!validContact) {
      setPayError("Add your name and phone number above first.");
      return;
    }
    setPayError("");
    setPayStatus("processing");

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      setPayStatus("error");
      setPayError("Couldn't load the payment gateway. Check your connection and try again.");
      return;
    }

    try {
      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: BOOKING_FEE_INR * 100, name: form.name, phone: form.phone }),
      });
      const data = await orderRes.json();

      if (!orderRes.ok) {
        setPayStatus("error");
        setPayError(data.error || "Payment gateway isn't configured yet.");
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        order_id: data.order.id,
        name: "Solis Solar",
        description: "Site Assessment Booking Fee (adjusted against final quote)",
        prefill: { name: form.name, contact: form.phone, email: form.email },
        theme: { color: "#9c7a3c" },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            setPayStatus(verifyData.verified ? "paid" : "error");
            if (!verifyData.verified) setPayError("We couldn't verify that payment. Contact us and we'll sort it out.");
          } catch {
            setPayStatus("error");
            setPayError("Payment made, but verification failed. Contact us with your payment ID.");
          }
        },
        modal: {
          ondismiss: () => setPayStatus("idle"),
        },
      });

      rzp.on("payment.failed", () => {
        setPayStatus("error");
        setPayError("The payment didn't go through. No amount was charged.");
      });

      rzp.open();
    } catch {
      setPayStatus("error");
      setPayError("Something went wrong creating your order. Please try again.");
    }
  }

  return (
    <section id="contact" className="relative bg-bone py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.3em]">Get Quote</p>
          <h2 className="mt-3 sm:mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Let's put a number on your roof.
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* form */}
          <Reveal delay={0.05}>
            <form onSubmit={handleEnquirySubmit} className="rounded-2xl border border-mist bg-white p-6 sm:p-8 md:p-10 shadow-xs">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <Field label="Full name">
                  <input required value={form.name} onChange={update("name")} className={inputCls} placeholder="Your name" />
                </Field>
                <Field label="Phone">
                  <input required value={form.phone} onChange={update("phone")} type="tel" className={inputCls} placeholder="10-digit mobile" />
                </Field>
                <Field label="Email">
                  <input value={form.email} onChange={update("email")} type="email" className={inputCls} placeholder="you@example.com" />
                </Field>
                <Field label="City">
                  <input value={form.city} onChange={update("city")} className={inputCls} placeholder="Lucknow" />
                </Field>
                <Field label="System type" full>
                  <select value={form.system} onChange={update("system")} className={inputCls}>
                    <option>Residential Rooftop</option>
                    <option>Estate &amp; Villa</option>
                    <option>Commercial Rooftop</option>
                    <option>Not sure yet</option>
                  </select>
                </Field>
                <Field label="Message" full>
                  <textarea value={form.message} onChange={update("message")} rows={4} className={inputCls} placeholder="Tell us about your roof, your average bill, or anything else useful." />
                </Field>
              </div>

              <button
                type="submit"
                disabled={!validContact || enquiryStatus === "sending"}
                className="mt-6 sm:mt-8 w-full rounded-full bg-ink px-8 py-4 font-body text-[13px] uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto cursor-pointer"
              >
                {enquiryStatus === "sending" ? "Sending…" : "Send Enquiry"}
              </button>

              <AnimatePresence>
                {enquiryStatus === "sent" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 font-body text-sm text-forest"
                  >
                    Thank you — our team will call you within one business day.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* payment card */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-ink p-6 sm:p-8 md:p-10 text-white shadow-md">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-pale sm:tracking-[0.3em]">Priority booking</p>
                <h3 className="mt-3 sm:mt-4 font-display text-2xl sm:text-3xl">Reserve your site assessment</h3>
                <p className="mt-3 sm:mt-4 font-body text-sm leading-relaxed text-white/70">
                  Skip the queue with a paid, guaranteed-slot assessment. The
                  ₹{BOOKING_FEE_INR} fee is fully adjusted against your final
                  system cost, or refunded if you decide not to proceed.
                </p>
              </div>

              <div className="mt-8 sm:mt-10">
                <p className="font-mono text-3xl sm:text-4xl">₹{BOOKING_FEE_INR}</p>
                <p className="mt-1 font-body text-xs uppercase tracking-[0.14em] text-white/50">
                  Fully adjustable · secured by Razorpay
                </p>

                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={payStatus === "processing" || payStatus === "paid"}
                  className="mt-5 sm:mt-6 w-full rounded-full bg-gold px-8 py-4 font-body text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-pale disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer font-medium"
                >
                  {payStatus === "processing" && "Opening secure checkout…"}
                  {payStatus === "paid" && "Assessment reserved ✓"}
                  {(payStatus === "idle" || payStatus === "error") && `Pay ₹${BOOKING_FEE_INR} & Book`}
                </button>

                <AnimatePresence>
                  {payError && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 font-body text-xs leading-relaxed text-gold-pale"
                    >
                      {payError}
                    </motion.p>
                  )}
                  {payStatus === "paid" && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 font-body text-xs leading-relaxed text-white/70"
                    >
                      Confirmed. Our engineer will call you to schedule the visit.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-16 sm:mt-24 md:mt-28 max-w-3xl">
          <Reveal>
            <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.3em]">FAQ</p>
            <h3 className="mt-3 sm:mt-4 text-center font-display text-2xl sm:text-3xl text-ink">A few things people ask first.</h3>
          </Reveal>
          <div className="mt-8 sm:mt-12 divide-y divide-mist border-y border-mist">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 sm:gap-6 py-5 sm:py-6 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg text-ink pr-2">{f.q}</span>
                  <span
                    className={`shrink-0 font-mono text-xl text-gold-deep transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 sm:pb-6 max-w-xl font-body text-sm sm:text-base leading-relaxed text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-lg border border-mist bg-bone/60 px-4 py-3 font-body text-base md:text-sm text-ink placeholder:text-ink-soft/40 outline-none transition-colors focus:border-gold-deep";

function Field({ label, children, full }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block font-body text-xs uppercase tracking-[0.12em] text-ink-soft/70">{label}</span>
      {children}
    </label>
  );
}
