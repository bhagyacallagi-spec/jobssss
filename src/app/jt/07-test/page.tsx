"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, Button, Badge } from "@/components/ui";
import {
  TestItem,
  loadTestChecklist,
  toggleTestItem,
  getPassedCount,
  areAllTestsPassed,
  resetTestChecklist,
} from "@/lib/testChecklist";

export default function TestChecklistPage() {
  const [testItems, setTestItems] = useState<TestItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load test checklist on mount
  useEffect(() => {
    const items = loadTestChecklist();
    setTestItems(items);
    setMounted(true);
  }, []);

  // Handle checkbox toggle
  const handleToggle = (id: string) => {
    const updated = toggleTestItem(testItems, id);
    setTestItems(updated);
  };

  // Handle reset
  const handleReset = () => {
    const reset = resetTestChecklist();
    setTestItems(reset);
  };

  // Calculate progress
  const passedCount = getPassedCount(testItems);
  const totalCount = testItems.length;
  const allPassed = areAllTestsPassed(testItems);
  const progressPercentage = totalCount > 0 ? (passedCount / totalCount) * 100 : 0;

  if (!mounted) {
    return (
      <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
        <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
              Test Checklist
            </h1>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
          <Card padding="lg">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-[#E5E4E0] rounded w-1/3"></div>
              <div className="h-4 bg-[#E5E4E0] rounded w-1/2"></div>
              <div className="space-y-3 mt-8">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="h-12 bg-[#E5E4E0] rounded"></div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      {/* Header */}
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Test Checklist
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Verify all functionality before shipping.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <Card padding="lg">
          {/* Test Summary */}
          <div className="mb-8 p-6 bg-[#F7F6F3] border border-[#E5E4E0] rounded">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#111111] mb-2">
                  Tests Passed: {passedCount} / {totalCount}
                </h2>
                {/* Progress Bar */}
                <div className="w-64 h-2 bg-[#E5E4E0] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      allPassed ? "bg-[#4A7C59]" : "bg-[#8B0000]"
                    }`}
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {!allPassed && (
                  <Badge variant="warning" size="md">
                    Resolve all issues before shipping
                  </Badge>
                )}
                {allPassed && (
                  <Badge variant="success" size="md">
                    All tests passed
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Warning Message */}
          {!allPassed && (
            <div className="mb-6 p-4 border border-[#B8860B]/30 bg-[#B8860B]/5 rounded">
              <p className="text-[#B8860B] text-sm">
                Resolve all issues before shipping.
              </p>
            </div>
          )}

          {/* Success Message */}
          {allPassed && (
            <div className="mb-6 p-4 border border-[#4A7C59]/30 bg-[#4A7C59]/5 rounded">
              <p className="text-[#4A7C59] text-sm">
                All tests passed. Ready to ship!
              </p>
            </div>
          )}

          {/* Checklist */}
          <div className="space-y-3">
            {testItems.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center gap-4 p-4 border rounded transition-all duration-150 ${
                  item.checked
                    ? "border-[#4A7C59]/30 bg-[#4A7C59]/5"
                    : "border-[#E5E4E0] bg-white hover:border-[#111111]/30"
                }`}
              >
                {/* Checkbox */}
                <label className="flex items-center gap-4 cursor-pointer flex-1">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => handleToggle(item.id)}
                      className="sr-only"
                    />
                    <div
                      className={`w-6 h-6 border-2 rounded transition-all duration-150 flex items-center justify-center ${
                        item.checked
                          ? "border-[#4A7C59] bg-[#4A7C59]"
                          : "border-[#E5E4E0] bg-white"
                      }`}
                    >
                      {item.checked && (
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-medium ${
                      item.checked ? "text-[#4A7C59]" : "text-[#111111]"
                    }`}
                  >
                    {index + 1}. {item.label}
                  </span>
                </label>

                {/* Tooltip */}
                <div className="group relative">
                  <button
                    type="button"
                    className="text-[#6B6B6B] hover:text-[#111111] transition-colors"
                    aria-label="How to test"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-[#111111] text-white text-sm rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-10">
                    {item.tooltip}
                    <div className="absolute -top-1 right-2 w-2 h-2 bg-[#111111] rotate-45"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-[#E5E4E0] flex flex-wrap items-center justify-between gap-4">
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Reset Test Status
            </Button>

            {allPassed && (
              <Link href="/jt/08-ship">
                <Button variant="primary">Proceed to Ship</Button>
              </Link>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
