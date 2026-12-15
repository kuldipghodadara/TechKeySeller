import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ScanLine,
  Camera,
  Video,
  Languages,
  Send,
  KeyRound,
  Users,
  History,
  ShieldCheck,
  Smartphone,
  Lock,
  CheckCircle2,
  Circle,
  ArrowRight,
} from "lucide-react";
import Disclaimer from "./Disclaimer";
import { APP_NAME, BASE_PATH, CONTACT_EMAIL, PLAY_LIVE, PLAY_URL } from "./content";

export const metadata: Metadata = {
  title: `${APP_NAME} – Return Claim App for Meesho Suppliers`,
  description: `${APP_NAME} is an Android app that helps Meesho suppliers file return claims faster: scan the AWB, capture waybill, packet and product photos, record the unboxing video and submit the claim from your phone.`,
  alternates: { canonical: `https://www.labelprime.in${BASE_PATH}` },
  openGraph: {
    title: `${APP_NAME} – Return Claim App for Meesho Suppliers`,
    description:
      "Scan the AWB, capture evidence, record the unboxing video and file the return claim from your phone.",
    url: `https://www.labelprime.in${BASE_PATH}`,
    images: [{ url: "/suppliers-pilot/icon.png", width: 512, height: 512, alt: APP_NAME }],
  },
};

const features = [
  {
    icon: ScanLine,
    title: "AWB scanner",
    text: "Scan the return parcel's barcode to pull up the order. Works in dim warehouses with the built-in flash.",
  },
  {
    icon: Camera,
    title: "Guided evidence photos",
    text: "Step-by-step capture of the waybill, packet barcode and product images, so no proof is missed.",
  },
  {
    icon: Video,
    title: "Unboxing video",
    text: "Record the unboxing in the app, with or without sound, and review it before you attach it.",
  },
  {
    icon: Languages,
    title: "English and Gujarati",
    text: "Use the app in English or ગુજરાતી, and generate a clear claim description in a tap.",
  },
  {
    icon: Send,
    title: "Submit from your phone",
    text: "Send the finished claim straight to your Meesho supplier panel. No laptop needed.",
  },
  {
    icon: KeyRound,
    title: "Return OTPs",
    text: "See delivery OTPs for return parcels, grouped by courier, and copy them with one tap.",
  },
  {
    icon: Users,
    title: "Multiple accounts",
    text: "Link more than one supplier account and switch between them in seconds.",
  },
  {
    icon: History,
    title: "Claim history",
    text: "Track drafts and submitted claims, and sync their status from the supplier panel.",
  },
];

const steps = [
  { title: "Scan the parcel", text: "Scan the AWB on the return packet to open the order." },
  { title: "Capture proof", text: "Take the waybill, packet and product photos the claim needs." },
  { title: "Record unboxing", text: "Film the unboxing in one take, right inside the app." },
  { title: "Review and submit", text: "Check everything on one screen and submit the claim." },
];

const faqs = [
  {
    q: `Is ${APP_NAME} an official Meesho app?`,
    a: `No. ${APP_NAME} is an independent app made by labelprime. It is not affiliated with or endorsed by Meesho.`,
  },
  {
    q: "Do you see my Meesho password?",
    a: "No. You sign in on Meesho's own login page inside the app. Your password and OTP go only to Meesho and are never stored by the app.",
  },
  {
    q: "Where are my photos and videos stored?",
    a: "On your phone. They are sent only to Meesho when you submit a claim. labelprime has no server that receives them.",
  },
  {
    q: "Which phones are supported?",
    a: "Android phones running Android 7.0 or newer, with a camera.",
  },
];

function PlayButton() {
  if (PLAY_LIVE) {
    return (
      <a
        href={PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-white font-bold shadow-lg hover:bg-slate-800 transition-colors"
      >
        <Smartphone size={18} aria-hidden />
        Get it on Google Play
      </a>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/90 px-5 py-3 text-white font-bold">
      <Smartphone size={18} aria-hidden />
      Coming soon to Google Play
    </span>
  );
}

function PhoneMock() {
  const rows = [
    { label: "Scan AWB", done: true },
    { label: "Waybill photo", done: true },
    { label: "Packet barcode photo", done: true },
    { label: "Product images", done: false, current: true },
    { label: "Unboxing video", done: false },
    { label: "Review & submit", done: false },
  ];
  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]" aria-hidden>
      <div
        className="absolute -inset-6 rounded-[3rem] blur-2xl -z-10"
        style={{ background: "linear-gradient(135deg, rgba(110,82,230,0.25), rgba(42,27,107,0.2))" }}
      />
      <div className="rounded-[2.5rem] bg-slate-900 p-2.5 shadow-2xl">
        <div className="rounded-[2rem] bg-[#F7F6FB] overflow-hidden">
          <div className="px-5 pt-6 pb-5 text-white" style={{ background: "linear-gradient(135deg, #6E52E6, #2A1B6B)" }}>
            <p className="text-[11px] font-semibold opacity-80">Return claim</p>
            <p className="text-lg font-extrabold leading-tight">AWB 1490 2387 5521</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/25">
              <div className="h-1.5 w-1/2 rounded-full bg-[#F5C542]" />
            </div>
            <p className="mt-1.5 text-[11px] opacity-80">3 of 6 steps done</p>
          </div>
          <ul className="p-3 space-y-2">
            {rows.map((r) => (
              <li
                key={r.label}
                className={`flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[13px] font-semibold ${
                  r.current ? "ring-2 ring-[#4C31B9]/60 text-slate-900" : "text-slate-700"
                }`}
              >
                {r.done ? (
                  <CheckCircle2 size={17} className="text-emerald-500 shrink-0" />
                ) : (
                  <Circle size={17} className={r.current ? "text-[#4C31B9] shrink-0" : "text-slate-300 shrink-0"} />
                )}
                {r.label}
              </li>
            ))}
          </ul>
          <div className="px-3 pb-4">
            <div className="rounded-xl bg-[#4C31B9] py-2.5 text-center text-[13px] font-bold text-white">
              Continue
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SuppliersPilotPage() {
  return (
    <div className="space-y-20 py-10 sm:py-14">
      {/* HERO */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAFF] border border-[#D9D1FF] text-xs font-bold text-[#4C31B9] uppercase tracking-wider">
            Android app for Meesho suppliers
          </span>
          <div className="flex items-center justify-center lg:justify-start gap-4">
            <Image
              src="/suppliers-pilot/icon.png"
              alt={`${APP_NAME} app icon`}
              width={72}
              height={72}
              priority
              className="rounded-2xl shadow-lg"
            />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              {APP_NAME}
            </h1>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-slate-800 leading-snug">
            File return claims in minutes,{" "}
            <span className="text-[#4C31B9]">right from your phone.</span>
          </p>
          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
            Scan the AWB, capture every photo the claim needs, record the unboxing
            video and submit it to your supplier panel, all in one guided flow.
          </p>
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <PlayButton />
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800 hover:border-slate-400 transition-colors"
            >
              How it works <ArrowRight size={18} aria-hidden />
            </a>
          </div>
        </div>
        <PhoneMock />
      </section>

      {/* FEATURES */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Everything a return claim needs
          </h2>
          <p className="text-slate-600">
            Built with suppliers who handle dozens of returns a day, so every step is
            quick and nothing gets missed.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#EEEAFF] text-[#4C31B9] flex items-center justify-center mb-4">
                <Icon size={22} aria-hidden />
              </div>
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24 space-y-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center">
          How it works
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative bg-white border border-slate-200/80 rounded-3xl p-6">
              <span
                className="w-9 h-9 rounded-full text-white font-extrabold flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #6E52E6, #2A1B6B)" }}
              >
                {i + 1}
              </span>
              <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PRIVACY */}
      <section
        className="rounded-[2.5rem] p-8 sm:p-12 text-white grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
        style={{ background: "linear-gradient(135deg, #4C31B9, #2A1B6B)" }}
      >
        <div className="md:col-span-2 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Your data stays on your phone
          </h2>
          <p className="text-white/85 leading-relaxed">
            {APP_NAME} has no server of its own. Your Meesho login session is
            encrypted on the device, your photos and videos stay on your phone, and
            claims go straight from the app to Meesho.
          </p>
          <Link
            href={`${BASE_PATH}/privacy`}
            className="inline-flex items-center gap-1.5 font-bold text-[#F5C542] hover:underline"
          >
            Read the privacy policy <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <ul className="space-y-3 text-sm font-semibold">
          <li className="flex items-center gap-2"><Lock size={18} className="text-[#F5C542]" aria-hidden /> Encrypted login session</li>
          <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-[#F5C542]" aria-hidden /> No password stored</li>
          <li className="flex items-center gap-2"><Smartphone size={18} className="text-[#F5C542]" aria-hidden /> No ads, no tracking</li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="space-y-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center">
          Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-white border border-slate-200/80 rounded-2xl px-5 py-4 open:shadow-sm"
            >
              <summary className="cursor-pointer list-none font-bold text-slate-900 flex justify-between gap-4">
                {f.q}
                <span className="text-[#4C31B9] transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-center text-sm text-slate-600">
          More questions? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#4C31B9] hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <Disclaimer className="max-w-3xl mx-auto border-t border-slate-200 pt-6" />
    </div>
  );
}
