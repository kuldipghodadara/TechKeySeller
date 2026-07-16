"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Mail, Phone, MapPin, Send, MessageSquare,
  HelpCircle, CheckCircle2, Clock
} from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "support",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.warning("⚠ Missing Fields: Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    toast.info("ℹ Submitting Message...");

    try {
      // Simulate API submit delay
      await new Promise(r => setTimeout(r, 1200));

      setIsSuccess(true);
      toast.success("✅ Inquiry Submitted Successfully!");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "support",
        message: ""
      });
    } catch (err) {
      toast.error("❌ Submission Failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageWithAdsLayout>
      <div className="space-y-16 max-w-5xl mx-auto">

      {/* TITLE HERO */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase tracking-wider"
        >
          Customer Service
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          How Can We Help You?
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium">
          Have questions about pricing plans, custom integrations, or crop alignment settings? Get in touch with our engineering support team.
        </p>
      </section>

      {/* CONTACT GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

        {/* Left Side: Contact Information Cards */}
        <div className="lg:col-span-2 space-y-6">

          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm space-y-6">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageSquare className="text-primary" size={18} />
              Contact Details
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</h4>
                  <a href="mailto:techkeyseller@gmail.com" className="text-sm font-bold text-slate-700 hover:text-primary transition-colors mt-0.5 block">
                    techkeyseller@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call / WhatsApp</h4>
                  <a href="tel:+919265338711" className="text-sm font-bold text-slate-700 hover:text-secondary transition-colors mt-0.5 block">
                    +91 7623922532
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office Location</h4>
                  <p className="text-sm font-bold text-slate-700 mt-0.5">
                    Gujarat, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Response Hours */}
          <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="text-white font-bold text-sm flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              Support Availability
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              We respond to WhatsApp requests within 1-2 hours during business schedules (9:00 AM - 7:00 PM IST). Technical email inquiries are usually resolved within 24 hours.
            </p>
          </div>

        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-slate-200/80 p-8 rounded-[2.5rem] shadow-sm relative overflow-hidden">

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 shadow-md">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">Message Received!</h3>
                <p className="text-sm text-slate-500 font-medium max-w-sm">
                  Thank you for contacting us. A support representative will review your message and reach out shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-xl transition cursor-pointer mt-4"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* Name Input */}
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder=" "
                      className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary peer transition-all"
                    />
                    <label 
                      htmlFor="name"
                      className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
                    >
                      Your Name *
                    </label>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder=" "
                      className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary peer transition-all"
                    />
                    <label 
                      htmlFor="email"
                      className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
                    >
                      Email Address *
                    </label>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* Phone Input */}
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder=" "
                      className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary peer transition-all"
                    />
                    <label 
                      htmlFor="phone"
                      className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
                    >
                      Phone Number
                    </label>
                  </div>

                  {/* Subject Input */}
                  <div className="relative">
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                      className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary peer transition-all cursor-pointer"
                    >
                      <option value="support">Technical Support</option>
                      <option value="billing">Plans & Billing</option>
                      <option value="api">Enterprise Customization</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                    <label 
                      htmlFor="subject"
                      className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
                    >
                      Subject Topic
                    </label>
                  </div>

                </div>

                {/* Message Input */}
                <div className="relative">
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder=" "
                    className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary peer transition-all resize-none"
                  />
                  <label 
                    htmlFor="message"
                    className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-6 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
                  >
                    Inquiry Message *
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all text-sm disabled:bg-slate-200 disabled:text-slate-400"
                  style={{ background: isSubmitting ? '' : 'linear-gradient(to right, #2563eb, #8b5cf6)', boxShadow: isSubmitting ? 'none' : '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Support Request
                    </>
                  )}
                </button>

              </form>
            )}

          </div>
        </div>

      </section>

      </div>
    </PageWithAdsLayout>
  );
}
