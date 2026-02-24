import { Card } from "@/components/ui";

export default function DigestPage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Digest
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Your daily 9AM summary of new job matches.
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <Card padding="lg">
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-6 border border-[#E5E4E0] rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[#6B6B6B]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="font-serif text-2xl font-medium text-[#111111] mb-3">
              Daily digest coming soon
            </h2>
            <p className="text-[#6B6B6B] max-w-md mx-auto">
              Once configured, you will receive a curated daily summary of new job matches delivered to your inbox every morning at 9AM.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
