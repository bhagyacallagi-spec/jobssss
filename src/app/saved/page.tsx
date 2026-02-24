"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { jobs, Job } from "@/lib/jobs";
import { JobCard, JobModal } from "@/components/jobs";
import { Card, Button, Toast } from "@/components/ui";
import { scoreJobs } from "@/lib/scoring";
import {
  UserPreferences,
  PREFERENCES_KEY,
  defaultPreferences,
} from "@/lib/preferences";
import {
  JobStatus,
  loadJobStatuses,
  saveJobStatus,
  getJobStatus,
} from "@/lib/status";

const SAVED_JOBS_KEY = "savedJobs";

export default function SavedPage() {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [jobStatuses, setJobStatuses] = useState<Record<string, JobStatus>>({});
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [hasPreferences, setHasPreferences] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Load saved jobs, preferences, and statuses from localStorage
  useEffect(() => {
    const storedSaved = localStorage.getItem(SAVED_JOBS_KEY);
    if (storedSaved) {
      setSavedJobs(JSON.parse(storedSaved));
    }

    const storedPrefs = localStorage.getItem(PREFERENCES_KEY);
    if (storedPrefs) {
      const prefs = { ...defaultPreferences, ...JSON.parse(storedPrefs) };
      setPreferences(prefs);
      setHasPreferences(true);
    }

    const statuses = loadJobStatuses();
    setJobStatuses(statuses);
  }, []);

  // Save to localStorage
  const saveToStorage = (jobIds: string[]) => {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(jobIds));
    setSavedJobs(jobIds);
  };

  // Toggle save job
  const handleSaveJob = (jobId: string) => {
    const newSaved = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];
    saveToStorage(newSaved);
  };

  // Handle status change
  const handleStatusChange = (jobId: string, status: JobStatus) => {
    saveJobStatus(jobId, status);
    setJobStatuses((prev) => ({ ...prev, [jobId]: status }));
    
    // Show toast
    setToastMessage(`Status updated: ${status}`);
    setShowToast(true);
  };

  // View job details
  const handleViewJob = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  // Apply to job
  const handleApply = (url: string) => {
    window.open(url, "_blank");
  };

  // Get saved jobs with scores
  const savedJobsWithScores = useMemo(() => {
    const scored = scoreJobs(jobs, preferences);
    return scored.filter((job) => savedJobs.includes(job.id));
  }, [savedJobs, preferences]);

  // Count by status
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "Not Applied": 0,
      "Applied": 0,
      "Rejected": 0,
      "Selected": 0,
    };
    savedJobsWithScores.forEach((job) => {
      const status = getJobStatus(job.id);
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }, [savedJobsWithScores, jobStatuses]);

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      {/* Header */}
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Saved Jobs
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Your curated list of opportunities.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        {savedJobs.length > 0 ? (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              <Card padding="md">
                <p className="text-sm text-[#6B6B6B] mb-1">Saved</p>
                <p className="font-serif text-2xl font-medium text-[#111111]">
                  {savedJobs.length}
                </p>
              </Card>
              <Card padding="md">
                <p className="text-sm text-[#6B6B6B] mb-1">Not Applied</p>
                <p className="font-serif text-2xl font-medium text-[#111111]">
                  {statusCounts["Not Applied"]}
                </p>
              </Card>
              <Card padding="md">
                <p className="text-sm text-[#6B6B6B] mb-1">Applied</p>
                <p className="font-serif text-2xl font-medium text-[#111111]">
                  {statusCounts["Applied"]}
                </p>
              </Card>
              <Card padding="md">
                <p className="text-sm text-[#6B6B6B] mb-1">Rejected</p>
                <p className="font-serif text-2xl font-medium text-[#111111]">
                  {statusCounts["Rejected"]}
                </p>
              </Card>
              <Card padding="md">
                <p className="text-sm text-[#6B6B6B] mb-1">Selected</p>
                <p className="font-serif text-2xl font-medium text-[#111111]">
                  {statusCounts["Selected"]}
                </p>
              </Card>
            </div>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedJobsWithScores.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={true}
                  status={getJobStatus(job.id)}
                  onView={handleViewJob}
                  onSave={handleSaveJob}
                  onApply={handleApply}
                  onStatusChange={handleStatusChange}
                  showScore={hasPreferences}
                />
              ))}
            </div>
          </>
        ) : (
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
                No jobs saved yet.
              </h2>
              <p className="text-[#6B6B6B] mb-6">
                Save jobs from the dashboard to track them here.
              </p>
              <Link href="/dashboard">
                <Button variant="primary">Browse Jobs</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>

      {/* Job Modal */}
      <JobModal
        job={selectedJob}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveJob}
        isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </main>
  );
}
