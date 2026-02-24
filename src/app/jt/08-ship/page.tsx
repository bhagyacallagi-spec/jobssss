"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, Button, Badge } from "@/components/ui";
import {
  loadTestChecklist,
  areAllTestsPassed,
  getPassedCount,
} from "@/lib/testChecklist";

export default function ShipPage() {
  const [isLocked, setIsLocked] = useState(true);
  const [passedCount, setPassedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(10);
  const [mounted, setMounted] = useState(false);

  // Check if all tests are passed on mount
  useEffect(() => {
    const items = loadTestChecklist();
    const allPassed = areAllTestsPassed(items);
    const passed = getPassedCount(items);
    
    setIsLocked(!allPassed);
    setPassedCount(passed);
    setTotalCount(items.length);
    setMounted(true);
  }, []);

  // Locked state
  if (mounted && isLocked) {
    return (
      <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
        {/* Header */}
        <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
              Ship
            </h1>
            <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
              Ready for deployment.
            </p>
          </div>
        </div>

        {/* Locked Content */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
          <Card padding="lg">
            <div className="text-center py-16">
              {/* Lock Icon */}
              <div className="w-20 h-20 mx-auto mb-6 border-2 border-[#B8860B] rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-[#B8860B]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#111111] mb-4">
                Complete all tests before shipping.
              </h2>

              <p className="text-[#6B6B6B] mb-6 max-w-md mx-auto">
                You have completed {passedCount} of {totalCount} required tests.
                Finish the checklist to unlock shipping.
              </p>

              {/* Progress */}
              <div className="max-w-sm mx-auto mb-8">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-[#6B6B6B]">Progress</span>
                  <span className="font-medium text-[#111111]">
                    {passedCount} / {totalCount}
                  </span>
                </div>
                <div className="w-full h-2 bg-[#E5E4E0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B8860B] transition-all duration-300"
                    style={{ width: `${(passedCount / totalCount) * 100}%` }}
                  ></div>
                </div>
              </div>

              <Link href="/jt/07-test">
                <Button variant="primary" size="lg">
                  Go to Test Checklist
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>
    );
  }

  // Unlocked state
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      {/* Header */}
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Ship
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Ready for deployment.
          </p>
        </div>
      </div>

      {/* Unlocked Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <Card padding="lg">
          <div className="text-center py-16">
            {/* Success Icon */}
            <div className="w-20 h-20 mx-auto mb-6 border-2 border-[#4A7C59] rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-[#4A7C59]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="font-serif text-3xl font-medium text-[#111111] mb-4">
              All tests passed!
            </h2>

            <p className="text-[#6B6B6B] mb-8 max-w-md mx-auto">
              Your Job Notification Tracker has passed all required tests and is
              ready for deployment.
            </p>

            <div className="mb-8">
              <Badge variant="success" size="md">
                {passedCount} / {totalCount} Tests Passed
              </Badge>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/">
                <Button variant="primary" size="lg">
                  Launch Application
                </Button>
              </Link>
              <Link href="/jt/07-test">
                <Button variant="secondary" size="lg">
                  Review Checklist
                </Button>
              </Link>
            </div>
          </div>

          {/* Deployment Summary */}
          <div className="mt-12 pt-8 border-t border-[#E5E4E0]">
            <h3 className="font-serif text-xl font-medium text-[#111111] mb-4">
              Deployment Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#F7F6F3] rounded">
                <p className="text-[#6B6B6B] mb-1">Application</p>
                <p className="font-medium text-[#111111]">Job Notification Tracker</p>
              </div>
              <div className="p-4 bg-[#F7F6F3] rounded">
                <p className="text-[#6B6B6B] mb-1">Version</p>
                <p className="font-medium text-[#111111]">1.0.0</p>
              </div>
              <div className="p-4 bg-[#F7F6F3] rounded">
                <p className="text-[#6B6B6B] mb-1">Tests Passed</p>
                <p className="font-medium text-[#4A7C59]">{passedCount} / {totalCount}</p>
              </div>
              <div className="p-4 bg-[#F7F6F3] rounded">
                <p className="text-[#6B6B6B] mb-1">Status</p>
                <p className="font-medium text-[#4A7C59]">Ready to Ship</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
