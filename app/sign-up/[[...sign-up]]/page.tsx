import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up — Relaymind",
};

export default function SignUpPage() {
  return (
    <div
      className="flex flex-1 flex-col items-center justify-center px-4 py-16"
      style={{ backgroundColor: "#09090b" }}
    >
      <SignUp forceRedirectUrl="/dashboard" signInUrl="/sign-in" />
    </div>
  );
}
