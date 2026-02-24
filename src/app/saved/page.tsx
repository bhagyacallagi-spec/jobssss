"use client";

import { useState, useEffect, useMemo } from "react";
import { jobs, Job } from "@/lib/jobs";
import { JobCard, JobModal } from "@/components/jobs";
import { Card } from "@/components/ui";

const SAVED_JOBS_KEY = "savedJobs";

export default function SavedPage() {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load saved jobs from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(SAVED_JOBS_KEY);
    if (stored) {
      setSavedJobs(JSON.parse(stored));
    }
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

  // View job details
  const handleViewJob = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  // Apply to job
  const handleApply = (url: string) => {
    window.open(url, "_blank");
  };

  // Get saved job objects
  const savedJobObjects = useMemo(() => {
    return jobs.filter((job) => savedJobs.includes(job.id));
  }, [savedJobs]);

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      {/* Header */}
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

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        {savedJobObjects.length > 0 ? (
          <>
            <p className="text-[#6B6B6B] mb-6">
              {savedJobObjects.length} {savedJobObjects.length === 1 ? "job" : "jobs"} saved
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedJobObjects.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={true}
                  onView={handleViewJob}
                  onSave={handleSaveJob}
                  onApply={handleApply}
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
                No saved jobs
              </h2>
              <p className="text-[#6B6B6B] max-w-md mx-auto">
                When you find interesting opportunities, save them here for quick access.
              </p>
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
    </main>
  );
}
