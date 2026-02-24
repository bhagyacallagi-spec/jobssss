import { Card } from "@/components/ui";

export default function DashboardPage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Dashboard
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Your personalized job matches and recommendations.
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <Card padding="lg">
          <div className="text-center py-16">
            <h2 className="font-serif text-2xl font-medium text-[#111111] mb-3">
              No jobs yet.
            </h2>
            <p className="text-[#6B6B6B] max-w-md mx-auto">
              In the next step, you will load a realistic dataset.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
