"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { jobs, Job } from "@/lib/jobs";
import { JobCard, JobModal, FilterBar } from "@/components/jobs";
import { Card, Button, Toast } from "@/components/ui";
import { scoreJobs, ScoredJob } from "@/lib/scoring";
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

export default function DashboardPage() {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [jobStatuses, setJobStatuses] = useState<Record<string, JobStatus>>({});
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [hasPreferences, setHasPreferences] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    mode: "",
    experience: "",
    source: "",
    status: "",
    sort: "Latest",
  });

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

  // Filter change handler
  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Toggle show only matches
  const handleToggleMatches = () => {
    setShowOnlyMatches((prev) => !prev);
  };

  // Calculate scored jobs
  const scoredJobs = useMemo(() => {
    return scoreJobs(jobs, preferences);
  }, [preferences]);

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    let result = scoredJobs.filter((job) => {
      // Keyword filter (title or company)
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(keyword);
        const matchesCompany = job.company.toLowerCase().includes(keyword);
        if (!matchesTitle && !matchesCompany) return false;
      }

      // Location filter
      if (filters.location && job.location !== filters.location) return false;

      // Mode filter
      if (filters.mode && job.mode !== filters.mode) return false;

      // Experience filter
      if (filters.experience && job.experience !== filters.experience)
        return false;

      // Source filter
      if (filters.source && job.source !== filters.source) return false;

      // Status filter
      if (filters.status) {
        const jobStatus = getJobStatus(job.id);
        if (jobStatus !== filters.status) return false;
      }

      // Show only matches filter
      if (showOnlyMatches && job.matchScore < preferences.minMatchScore)
        return false;

      return true;
    });

    // Sort
    switch (filters.sort) {
      case "Latest":
        result = result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        break;
      case "Match Score":
        result = result.sort((a, b) => b.matchScore - a.matchScore);
        break;
      case "Salary: Low to High":
        result = result.sort((a, b) => {
          const aVal = extractSalaryValue(a.salaryRange);
          const bVal = extractSalaryValue(b.salaryRange);
          return aVal - bVal;
        });
        break;
      case "Salary: High to Low":
        result = result.sort((a, b) => {
          const aVal = extractSalaryValue(a.salaryRange);
          const bVal = extractSalaryValue(b.salaryRange);
          return bVal - aVal;
        });
        break;
    }

    return result;
  }, [scoredJobs, filters, showOnlyMatches, preferences.minMatchScore]);

  // Extract numeric salary value for sorting
  const extractSalaryValue = (salaryRange: string): number => {
    const match = salaryRange.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  // Calculate average match score
  const averageMatchScore = useMemo(() => {
    if (filteredJobs.length === 0) return 0;
    const total = filteredJobs.reduce((sum, job) => sum + job.matchScore, 0);
    return Math.round(total / filteredJobs.length);
  }, [filteredJobs]);

  // Count jobs by status
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "Not Applied": 0,
      "Applied": 0,
      "Rejected": 0,
      "Selected": 0,
    };
    jobs.forEach((job) => {
      const status = getJobStatus(job.id);
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }, [jobStatuses]);

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      {/* Header */}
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

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        {/* Preferences Banner */}
        {!hasPreferences && (
          <div className="mb-8 p-4 bg-[#8B0000]/5 border border-[#8B0000]/20 rounded">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <p className="text-[#111111]">
                Set your preferences to activate intelligent matching.
              </p>
              <Link href="/settings">
                <Button variant="primary" size="sm">
                  Configure Preferences
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <Card padding="md">
            <p className="text-sm text-[#6B6B6B] mb-1">Total Jobs</p>
            <p className="font-serif text-2xl font-medium text-[#111111]">
              {jobs.length}
            </p>
          </Card>
          <Card padding="md">
            <p className="text-sm text-[#6B6B6B] mb-1">Filtered</p>
            <p className="font-serif text-2xl font-medium text-[#111111]">
              {filteredJobs.length}
            </p>
          </Card>
          <Card padding="md">
            <p className="text-sm text-[#6B6B6B] mb-1">Saved</p>
            <p className="font-serif text-2xl font-medium text-[#111111]">
              {savedJobs.length}
            </p>
          </Card>
          <Card padding="md">
            <p className="text-sm text-[#6B6B6B] mb-1">Applied</p>
            <p className="font-serif text-2xl font-medium text-[#111111]">
              {statusCounts["Applied"]}
            </p>
          </Card>
          <Card padding="md">
            <p className="text-sm text-[#6B6B6B] mb-1">Selected</p>
            <p className="font-serif text-2xl font-medium text-[#111111]">
              {statusCounts["Selected"]}
            </p>
          </Card>
          {hasPreferences && (
            <Card padding="md">
              <p className="text-sm text-[#6B6B6B] mb-1">Avg Match</p>
              <p className="font-serif text-2xl font-medium text-[#111111]">
                {averageMatchScore}%
              </p>
            </Card>
          )}
        </div>

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          showOnlyMatches={showOnlyMatches}
          onToggleMatches={handleToggleMatches}
          hasPreferences={hasPreferences}
          showStatusFilter={true}
        />

        {/* Jobs Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobs.includes(job.id)}
                status={getJobStatus(job.id)}
                onView={handleViewJob}
                onSave={handleSaveJob}
                onApply={handleApply}
                onStatusChange={handleStatusChange}
                showScore={hasPreferences}
              />
            ))}
          </div>
        ) : (
          <Card padding="lg">
            <div className="text-center py-16">
              <h2 className="font-serif text-2xl font-medium text-[#111111] mb-3">
                {showOnlyMatches
                  ? "No roles match your criteria."
                  : "No jobs match your search."}
              </h2>
              <p className="text-[#6B6B6B] mb-6">
                {showOnlyMatches
                  ? "Adjust filters or lower your match threshold."
                  : "Try adjusting your filters to see more results."}
              </p>
              {showOnlyMatches && (
                <Button variant="secondary" onClick={handleToggleMatches}>
                  Show All Jobs
                </Button>
              )}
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
