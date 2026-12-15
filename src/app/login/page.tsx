import LoginClient from "./LoginClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | labelprime",
  description: "Login to your labelprime account.",
  // Auth pages must not be indexed
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function LoginPage() {
  return <LoginClient />;
}
