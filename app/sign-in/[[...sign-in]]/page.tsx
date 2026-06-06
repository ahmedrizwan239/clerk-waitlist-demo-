import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in — Relaymind",
};

export default function SignInPage() {
  return (
    <div
      className="flex flex-1 flex-col items-center justify-center px-4 py-16"
      style={{ backgroundColor: "#09090b" }}
    >
      <SignIn forceRedirectUrl="/dashboard" signUpUrl="/sign-up" />
    </div>
  );
}
