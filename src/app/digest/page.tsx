"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { jobs } from "@/lib/jobs";
import { scoreJobs } from "@/lib/scoring";
import {
  DailyDigest,
  generateDigest,
  saveDigest,
  loadTodaysDigest,
  hasTodaysDigest,
  formatDigestAsText,
  createEmailDraft,
  getFormattedDate,
} from "@/lib/digest";
import {
  UserPreferences,
  PREFERENCES_KEY,
  defaultPreferences,
} from "@/lib/preferences";
import {
  StatusUpdate,
  loadStatusHistory,
  getStatusBadgeVariant,
} from "@/lib/status";
import { Button, Badge } from "@/components/ui";

export default function DigestPage() {
  const [digest, setDigest] = useState<DailyDigest | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [hasPreferences, setHasPreferences] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusHistory, setStatusHistory] = useState<StatusUpdate[]>([]);

  // Load preferences and digest on mount
  useEffect(() => {
    const storedPrefs = localStorage.getItem(PREFERENCES_KEY);
    if (storedPrefs) {
      const prefs = { ...defaultPreferences, ...JSON.parse(storedPrefs) };
      setPreferences(prefs);
      setHasPreferences(true);

      // Try to load existing digest
      const existingDigest = loadTodaysDigest();
      if (existingDigest) {
        setDigest(existingDigest);
      }
    }

    // Load status history
    const history = loadStatusHistory();
    setStatusHistory(history);
  }, []);

  // Generate digest
  const handleGenerateDigest = () => {
    setIsGenerating(true);

    // Simulate processing delay
    setTimeout(() => {
      const scoredJobs = scoreJobs(jobs, preferences);
      const newDigest = generateDigest(scoredJobs);
      saveDigest(newDigest);
      setDigest(newDigest);
      setIsGenerating(false);
    }, 500);
  };

  // Copy to clipboard
  const handleCopyToClipboard = async () => {
    if (!digest) return;

    try {
      await navigator.clipboard.writeText(formatDigestAsText(digest));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Create email draft
  const handleCreateEmail = () => {
    if (!digest) return;
    window.location.href = createEmailDraft(digest);
  };

  // Get badge color based on match score
  const getScoreColor = (score: number): "success" | "warning" | "default" | "subtle" => {
    if (score >= 80) return "success";
    if (score >= 60) return "warning";
    if (score >= 40) return "default";
    return "subtle";
  };

  // Get job details by ID
  const getJobById = (jobId: string) => {
    return jobs.find((job) => job.id === jobId);
  };

  // Format timestamp
  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // No preferences state
  if (!hasPreferences) {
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
          <div className="max-w-2xl mx-auto text-center py-16">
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
              Set preferences to generate a personalized digest.
            </h2>
            <p className="text-[#6B6B6B] mb-6">
              Configure your job preferences to receive a tailored daily digest.
            </p>
            <Link href="/settings">
              <Button variant="primary">Configure Preferences</Button>
            </Link>
          </div>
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
            Digest
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Your daily 9AM summary of new job matches.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        {/* Demo Mode Note */}
        <div className="max-w-3xl mx-auto mb-8 p-4 bg-[#F7F6F3] border border-[#E5E4E0] rounded text-center">
          <p className="text-sm text-[#6B6B6B]">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>

        {/* Generate Button */}
        {!digest && (
          <div className="max-w-3xl mx-auto text-center mb-10">
            <Button
              variant="primary"
              size="lg"
              onClick={handleGenerateDigest}
              isLoading={isGenerating}
            >
              {isGenerating
                ? "Generating..."
                : "Generate Today's 9AM Digest (Simulated)"}
            </Button>
          </div>
        )}

        {/* Digest Content */}
        {digest && (
          <div className="max-w-3xl mx-auto">
            {/* Email-style Card */}
            <div className="bg-white border border-[#E5E4E0] rounded shadow-sm">
              {/* Email Header */}
              <div className="p-8 border-b border-[#E5E4E0]">
                <h2 className="font-serif text-3xl font-medium text-[#111111] mb-2">
                  Top 10 Jobs For You — 9AM Digest
                </h2>
                <p className="text-[#6B6B6B]">{getFormattedDate()}</p>
              </div>

              {/* Email Body */}
              <div className="p-8">
                {digest.jobs.length > 0 ? (
                  <div className="space-y-8">
                    {digest.jobs.map((job, index) => (
                      <div
                        key={job.id}
                        className="pb-8 border-b border-[#E5E4E0] last:border-0 last:pb-0"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-serif text-xl font-medium text-[#111111]">
                            {index + 1}. {job.title}
                          </h3>
                          <Badge variant={getScoreColor(job.matchScore)} size="sm">
                            {job.matchScore}% match
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-[#6B6B6B] mb-4">
                          <p>
                            <span className="font-medium">Company:</span> {job.company}
                          </p>
                          <p>
                            <span className="font-medium">Location:</span> {job.location}
                          </p>
                          <p>
                            <span className="font-medium">Experience:</span> {job.experience} years
                          </p>
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => window.open(job.applyUrl, "_blank")}
                        >
                          Apply
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <h3 className="font-serif text-xl font-medium text-[#111111] mb-2">
                      No matching roles today.
                    </h3>
                    <p className="text-[#6B6B6B]">Check again tomorrow.</p>
                  </div>
                )}
              </div>

              {/* Email Footer */}
              <div className="p-8 border-t border-[#E5E4E0] bg-[#F7F6F3]">
                <p className="text-sm text-[#6B6B6B] text-center">
                  This digest was generated based on your preferences.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center">
              <Button
                variant={copied ? "secondary" : "primary"}
                onClick={handleCopyToClipboard}
              >
                {copied ? "Copied!" : "Copy Digest to Clipboard"}
              </Button>
              <Button variant="secondary" onClick={handleCreateEmail}>
                Create Email Draft
              </Button>
              <Button
                variant="ghost"
                onClick={handleGenerateDigest}
                isLoading={isGenerating}
              >
                Regenerate
              </Button>
            </div>
          </div>
        )}

        {/* Recent Status Updates Section */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="font-serif text-2xl font-medium text-[#111111] mb-6">
            Recent Status Updates
          </h2>

          {statusHistory.length > 0 ? (
            <div className="bg-white border border-[#E5E4E0] rounded shadow-sm">
              <div className="p-6">
                <div className="space-y-4">
                  {statusHistory.slice(0, 10).map((update, index) => {
                    const job = getJobById(update.jobId);
                    if (!job) return null;

                    return (
                      <div
                        key={`${update.jobId}-${update.timestamp}-${index}`}
                        className="flex items-center justify-between py-3 border-b border-[#E5E4E0] last:border-0"
                      >
                        <div>
                          <p className="font-medium text-[#111111]">{job.title}</p>
                          <p className="text-sm text-[#6B6B6B]">{job.company}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge variant={getStatusBadgeVariant(update.status)} size="sm">
                            {update.status}
                          </Badge>
                          <span className="text-sm text-[#6B6B6B]">
                            {formatTimestamp(update.timestamp)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E5E4E0] rounded p-8 text-center">
              <p className="text-[#6B6B6B]">
                No status updates yet. Update job statuses from the dashboard or saved jobs page.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
