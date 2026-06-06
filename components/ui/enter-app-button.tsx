"use client";
import { useUser } from "@clerk/nextjs";
import { RainbowButton } from "./rainbow-button";
import { WarpBackground } from "./warp-background";
import Link from "next/link";
import { Spinner } from "./spinner";

function EnterAppButton() {
  const { user, isLoaded } = useUser();
  const name =
    user?.firstName ??
    user?.username ??
    user?.emailAddresses[0]?.emailAddress ??
    "there";
  return (
    <WarpBackground>
      <div className="w-80">
        {isLoaded ? (
          <Link href="/dashboard" className="w-full block text-center">
            <RainbowButton variant="outline" size="lg" className="text-xl">
              Enter the App{" "}
              <span className="font-bold bg-gradient-to-r from-violet-100 to-violet-500 bg-clip-text text-transparent transition-colors">
                {name}!
              </span>
            </RainbowButton>
          </Link>
        ) : (
          <div className="w-full block text-center">
            <RainbowButton variant="outline" size="lg" className="text-xl">
              <Spinner className="w-7 h-7" />
            </RainbowButton>
          </div>
        )}
      </div>
    </WarpBackground>
  );
}

export default EnterAppButton;
