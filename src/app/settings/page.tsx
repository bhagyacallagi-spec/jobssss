"use client";

import { Card, Input, Button } from "@/components/ui";

export default function SettingsPage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Settings
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Configure your job preferences to receive personalized matches.
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="max-w-2xl">
          <Card padding="lg">
            <div className="space-y-8">
              {/* Role Keywords */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Role Keywords
                </h2>
                <Input
                  label="Job Titles"
                  placeholder="e.g., Product Manager, UX Designer, Software Engineer"
                  helperText="Enter keywords separated by commas"
                />
              </div>

              {/* Preferred Locations */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Preferred Locations
                </h2>
                <Input
                  label="Cities or Regions"
                  placeholder="e.g., San Francisco, Remote, New York"
                  helperText="Enter locations separated by commas"
                />
              </div>

              {/* Work Mode */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Work Mode
                </h2>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-3 p-4 border border-[#E5E4E0] rounded cursor-pointer hover:border-[#8B0000] transition-colors duration-150">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#8B0000]"
                    />
                    <span className="text-[#111111]">Remote</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-[#E5E4E0] rounded cursor-pointer hover:border-[#8B0000] transition-colors duration-150">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#8B0000]"
                    />
                    <span className="text-[#111111]">Hybrid</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-[#E5E4E0] rounded cursor-pointer hover:border-[#8B0000] transition-colors duration-150">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#8B0000]"
                    />
                    <span className="text-[#111111]">Onsite</span>
                  </label>
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Experience Level
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["Entry Level", "Mid Level", "Senior", "Lead"].map((level) => (
                    <label
                      key={level}
                      className="flex items-center gap-3 p-4 border border-[#E5E4E0] rounded cursor-pointer hover:border-[#8B0000] transition-colors duration-150"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-[#8B0000]"
                      />
                      <span className="text-[#111111] text-sm">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-[#E5E4E0]">
                <Button variant="primary" size="md">
                  Save Preferences
                </Button>
                <Button variant="secondary" size="md">
                  Reset
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
