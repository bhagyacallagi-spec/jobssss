import Link from "next/link";
import { Button } from "@/components/ui";

export default function LandingPage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3] flex items-center justify-center">
      <div className="max-w-[720px] mx-auto px-6 lg:px-10 text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-medium text-[#111111] tracking-tight leading-tight">
          Stop Missing The Right Jobs.
        </h1>
        <p className="mt-6 text-xl text-[#6B6B6B] leading-relaxed">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <div className="mt-10">
          <Link href="/settings">
            <Button variant="primary" size="lg">
              Start Tracking
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
