"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * VisionOS Premium Contact Page
 * - Tailwind + Framer Motion only
 * - Glassmorphism, aurora background, spotlight cursor
 * - Floating contact cards, animated form, validation + success state
 * - Map panel, social icons, footer
 *
 * Replace: src/app/contact/page.tsx
 */

const floatTransition = {
  y: {
    duration: 3,
    yoyo: Infinity,
    ease: "easeInOut",
  },
  rotate: {
    duration: 8,
    yoyo: Infinity,
    ease: "linear",
  },
};

export default function ContactPage() {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  // Spotlight cursor
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  // Floating parallax positions
  const orb1 = useRef<HTMLDivElement | null>(null);
  const orb2 = useRef<HTMLDivElement | null>(null);
  const orb3 = useRef<HTMLDivElement | null>(null);

  // Validation
  const validate = () => {
    const errs: any = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Enter a valid email";
    if (!message.trim() || message.trim().length < 10)
      errs.message = "Message must be at least 10 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // Fake submit delay for demo
      await new Promise((r) => setTimeout(r, 1200));
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrors({ submit: "Failed to send. Try again later." });
    } finally {
      setSubmitting(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  // Spotlight cursor follow
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const el = spotlightRef.current;
      const page = pageRef.current;
      if (!el || !page) return;
      const rect = page.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`;
    };
    const handleTouch = (e: TouchEvent) => {
      if (!e.touches || e.touches.length === 0) return;
      handleMove(e.touches[0] as unknown as MouseEvent);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleTouch);
    };
  }, []);

  // Simple parallax for orbs
  useEffect(() => {
    const handleParallax = (e: MouseEvent) => {
      const rect = pageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const mx = e.clientX - cx;
      const my = e.clientY - cy;
      if (orb1.current) {
        orb1.current.style.transform = `translate3d(${mx * 0.03}px, ${my * 0.02}px, 0)`;
      }
      if (orb2.current) {
        orb2.current.style.transform = `translate3d(${mx * 0.02}px, ${my * 0.03}px, 0)`;
      }
      if (orb3.current) {
        orb3.current.style.transform = `translate3d(${mx * 0.01}px, ${my * 0.015}px, 0)`;
      }
    };
    window.addEventListener("mousemove", handleParallax);
    return () => window.removeEventListener("mousemove", handleParallax);
  }, []);

  return (
    <div
      ref={pageRef}
      className=" bg-black relative w-screen h-screen text-white "
    >
      {/* Aurora + Orbs */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Large blurred color blobs */}
        <motion.div
          ref={orb1}
          style={{ mixBlendMode: "screen" }}
          animate={{ rotate: [0, 15, 0, -15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-36 -top-36 w-[520px] h-[520px] rounded-full bg-gradient-to-r from-purple-500/30 via-pink-400/20 to-blue-400/20 blur-3xl"
        />
        <motion.div
          ref={orb2}
          style={{ mixBlendMode: "screen" }}
          animate={{ rotate: [0, -10, 0, 10, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-120px] top-[-80px] w-[420px] h-[420px] rounded-full bg-gradient-to-r from-sky-400/20 via-indigo-400/20 to-cyan-300/10 blur-3xl"
        />
        <motion.div
          ref={orb3}
          style={{ mixBlendMode: "screen" }}
          animate={{ rotate: [0, 7, 0, -7, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-52 left-10 w-[420px] h-[420px] rounded-full bg-gradient-to-r from-emerald-400/10 via-teal-300/10 to-blue-500/10 blur-3xl"
        />
      </div>

      {/* Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed -z-10 transform transition-transform duration-150"
        style={{ left: 0, top: 0 }}
      >
        <div className="w-[400px] h-[400px] rounded-full bg-gradient-to-r from-white/6 via-white/3 to-transparent blur-3xl" />
      </div>

      {/* Top spacing + hero */}
      <div className="pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero glass card */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-8 md:p-12 backdrop-blur-2xl bg-white/6 border border-white/10 shadow-[0_20px_60px_rgba(2,6,23,0.6)]"
          >
            {/* subtle floating badges */}
            

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                  Get in touch — let’s build something beautiful
                </h1>
                <p className="mt-4 text-gray-300 max-w-xl">
                  Whether you have questions, want a demo, or are ready to start,
                  send us a message. We reply within 24 hours. This contact flow
                  uses VisionOS-inspired glass UI, motion, and tactile feedback.
                </p>

                <div className="mt-6 flex gap-3">
                  <a
                    href="#form"
                    className="inline-flex items-center gap-3 bg-gradient-to-b from-blue-500 to-blue-700 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg hover:scale-[1.02] transition"
                  >
                    Send a Message
                  </a>
                  <a
                    href="#cards"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-sm hover:bg-white/8 transition"
                  >
                    Contact Info
                  </a>
                </div>
              </div>

              {/* Hero visual: floating glass phone / card */}
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mx-auto w-full max-w-sm"
                >
                  <div className="rounded-2xl p-6 backdrop-blur-3xl bg-white/6 border border-white/8 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-200">Support</p>
                        <h3 className="text-lg font-semibold">Live team</h3>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-green-300 font-semibold">Online</p>
                        <p className="text-xs text-gray-300">Typically replies in 1 day</p>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-white/6 pt-4">
                      <p className="text-sm text-gray-300">How we help</p>
                      <ul className="mt-3 text-sm text-gray-300 space-y-2">
                        <li>Product demos</li>
                        <li>Course enquiries</li>
                        <li>Partnerships & bulk programs</li>
                      </ul>
                    </div>
                  </div>

                  {/* glow under */}
                  <div className="absolute -bottom-6 left-6 w-36 h-6 bg-gradient-to-r from-blue-400/20 to-purple-400/10 rounded-full blur-xl" />
                </motion.div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Main content: form + cards */}
      <main className="max-w-6xl mx-auto px-6 grid lg:grid-cols-3 gap-8 pb-20">
        {/* Left: Form (spans 2 cols) */}
        <section id="form" className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="backdrop-blur-2xl bg-white/6 border border-white/10 rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">Send us a message</h2>
                <p className="mt-2 text-gray-300 max-w-lg">
                  Use the form to send details and we’ll get back to you shortly.
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-300">Response time</p>
                <p className="text-sm font-semibold">Within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-gray-300">Full name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`mt-1 block w-full rounded-xl p-3 bg-white/6 border ${
                      errors.name ? "border-red-400" : "border-white/10"
                    } placeholder-gray-400 text-white outline-none focus:border-blue-400 transition`}
                    placeholder="John Doe"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 mt-1">{errors.name}</p>
                  )}
                </label>

                <label className="block">
                  <span className="text-sm text-gray-300">Email address</span>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`mt-1 block w-full rounded-xl p-3 bg-white/6 border ${
                      errors.email ? "border-red-400" : "border-white/10"
                    } placeholder-gray-400 text-white outline-none focus:border-blue-400 transition`}
                    placeholder="you@domain.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                  )}
                </label>
              </div>

              <label className="block">
                <span className="text-sm text-gray-300">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`mt-1 block w-full rounded-xl p-3 bg-white/6 border ${
                    errors.message ? "border-red-400" : "border-white/10"
                  } placeholder-gray-400 text-white outline-none focus:border-blue-400 transition min-h-[140px]`}
                  placeholder="Tell us about your project, goals, or question..."
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                )}
              </label>

              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-gradient-to-b from-blue-500 to-blue-700 px-6 py-3 rounded-xl text-white font-semibold shadow-lg disabled:opacity-60"
                >
                  {submitting ? (
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      ></path>
                    </svg>
                  ) : null}
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setMessage("");
                    setErrors({});
                  }}
                  className="px-4 py-2 rounded-xl bg-white/6 border border-white/10 text-sm hover:bg-white/8 transition"
                >
                  Reset
                </button>

                <div className="ml-auto text-sm text-gray-300">
                  {success && <span className="text-green-300">Message sent ✓</span>}
                </div>
              </div>

              {errors.submit && (
                <p className="text-sm text-red-400 mt-2">{errors.submit}</p>
              )}
            </form>
          </motion.div>

          {/* Optional tips / FAQ style */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 grid sm:grid-cols-2 gap-4"
          >
            <div className="rounded-2xl p-4 backdrop-blur-2xl bg-white/4 border border-white/8">
              <h4 className="font-semibold">What to include?</h4>
              <p className="text-sm text-gray-300 mt-2">
                A short summary, your timeline, budget (if any), and preferred contact method helps us reply faster.
              </p>
            </div>
            <div className="rounded-2xl p-4 backdrop-blur-2xl bg-white/4 border border-white/8">
              <h4 className="font-semibold">Need a quick answer?</h4>
              <p className="text-sm text-gray-300 mt-2">
                Mention "urgent" in the subject and we'll try to prioritise. For immediate queries use our phone number below.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Right column: contact cards + map */}
        <aside id="cards" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-6 backdrop-blur-2xl bg-white/6 border border-white/10"
          >
            <h3 className="font-semibold text-lg">Contact info</h3>
            <p className="text-sm mt-2 text-gray-300">
              We are available across India and offer both online and offline services.
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="flex-none w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-white/90">
                  📍
                </div>
                <div>
                  <div className="text-sm font-semibold">Head Office</div>
                  <div className="text-xs text-gray-300">New Delhi, India</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-none w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-white/90">
                  ✉️
                </div>
                <div>
                  <div className="text-sm font-semibold">Email</div>
                  <a className="text-xs text-gray-300" href="mailto:support@musicschool.com">
                    support@musicschool.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-none w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-white/90">
                  ☎️
                </div>
                <div>
                  <div className="text-sm font-semibold">Phone</div>
                  <div className="text-xs text-gray-300">+91 98765 43210</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-none w-12 h-12 rounded-xl bg-amber-400/20 flex items-center justify-center text-white/90">
                  ⏱️
                </div>
                <div>
                  <div className="text-sm font-semibold">Hours</div>
                  <div className="text-xs text-gray-300">Mon - Fri, 9am - 6pm</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Panel */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="rounded-3xl overflow-hidden border border-white/10"
          >
            <div className="relative">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=new+delhi+india&output=embed"
                className="w-full h-40"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 backdrop-blur-md bg-white/6 rounded-xl p-3 border border-white/10">
                <div className="text-xs text-gray-200 font-semibold">Head Office</div>
                <div className="text-xs text-gray-300">New Delhi, India</div>
              </div>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="rounded-3xl p-4 backdrop-blur-2xl bg-white/6 border border-white/10"
          >
            <h4 className="font-semibold">Social</h4>
            <p className="text-sm text-gray-300 mt-2">Follow us for updates and free tutorials.</p>
            <div className="mt-3 flex gap-3">
              <a
                href="#"
                className="px-3 py-2 rounded-xl bg-white/6 border border-white/10 hover:scale-105 transition"
              >
                Twitter
              </a>
              <a
                href="#"
                className="px-3 py-2 rounded-xl bg-white/6 border border-white/10 hover:scale-105 transition"
              >
                Instagram
              </a>
              <a
                href="#"
                className="px-3 py-2 rounded-xl bg-white/6 border border-white/10 hover:scale-105 transition"
              >
                YouTube
              </a>
            </div>
          </motion.div>
        </aside>
      </main>

      {/* CTA band */}
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-6 mt-6 backdrop-blur-2xl bg-white/6 border border-white/10 flex items-center justify-between gap-4"
        >
          <div>
            <h4 className="text-lg font-semibold">Prefer a demo call?</h4>
            <p className="text-sm text-gray-300">Schedule a 30-minute walkthrough with our team.</p>
          </div>
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-gradient-to-b from-blue-500 to-blue-700 px-5 py-3 rounded-xl text-white font-semibold shadow-lg hover:scale-[1.02] transition"
            >
              Schedule a Call
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="rounded-2xl p-6 backdrop-blur-2xl bg-white/6 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white">
                  SM
                </div>
                <div>
                  <div className="font-semibold">Startup Music</div>
                  <div className="text-xs text-gray-300">Learn with the pros</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-300">© {new Date().getFullYear()} Startup Music. All rights reserved.</p>
            </div>

            <div className="rounded-2xl p-6 backdrop-blur-2xl bg-white/6 border border-white/10">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h5 className="font-semibold">Products</h5>
                  <ul className="mt-2 text-sm text-gray-300 space-y-2">
                    <li><a href="#">Courses</a></li>
                    <li><a href="#">Teachers</a></li>
                    <li><a href="#">Events</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold">Company</h5>
                  <ul className="mt-2 text-sm text-gray-300 space-y-2">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Contact</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-6 backdrop-blur-2xl bg-white/6 border border-white/10">
              <h5 className="font-semibold">Subscribe</h5>
              <p className="text-sm text-gray-300 mt-2">Get updates about new courses and workshops.</p>
              <div className="mt-4 flex gap-2">
                <input className="flex-1 rounded-xl p-3 bg-white/6 border border-white/10 placeholder-gray-400 text-white outline-none" placeholder="Your email" />
                <button className="px-4 py-3 rounded-xl bg-gradient-to-b from-blue-500 to-blue-700 text-white font-semibold">Subscribe</button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-gray-400">
            Built with ❤️ — VisionOS inspired UI & Framer Motion
          </div>
        </div>
      </footer>

      {/* Small success toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35 }}
            className="fixed right-6 bottom-6 z-[60]"
          >
            <div className="rounded-xl p-4 bg-white/6 backdrop-blur-2xl border border-white/10 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-300">✓</div>
                <div>
                  <div className="font-semibold">Message sent</div>
                  <div className="text-sm text-gray-300">Thanks — we’ll be in touch soon.</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessibility: hidden live region for updates */}
      <div aria-live="polite" className="sr-only">
        {success ? "Message sent successfully" : ""}
      </div>
    </div>
  );
}
