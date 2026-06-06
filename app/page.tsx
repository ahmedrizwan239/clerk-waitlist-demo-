import { Hero } from "@/components/hero";
import { SocialProof } from "@/components/social-proof";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div
      className="flex flex-1 flex-col"
      style={{ backgroundColor: "#09090b" }}
    >
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <Features />
      </main>

      <Footer />
    </div>
  );
}
