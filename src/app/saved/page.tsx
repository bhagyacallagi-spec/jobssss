import { Card } from "@/components/ui";

export default function SavedPage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Saved
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Jobs you have bookmarked for later review.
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
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </div>
            <h2 className="font-serif text-2xl font-medium text-[#111111] mb-3">
              No saved jobs
            </h2>
            <p className="text-[#6B6B6B] max-w-md mx-auto">
              When you find interesting opportunities, save them here for quick access.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
