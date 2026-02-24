"use client";

import { Job } from "@/lib/jobs";
import { Badge, Button } from "@/components/ui";
import { getScoreBadgeVariant } from "@/lib/scoring";
import { JobStatus, statusOptions, getStatusButtonStyle } from "@/lib/status";

interface JobCardProps {
  job: Job & { matchScore?: number };
  isSaved: boolean;
  status: JobStatus;
  onView: (job: Job) => void;
  onSave: (jobId: string) => void;
  onApply: (url: string) => void;
  onStatusChange?: (jobId: string, status: JobStatus) => void;
  showScore?: boolean;
}

export default function JobCard({
  job,
  isSaved,
  status,
  onView,
  onSave,
  onApply,
  onStatusChange,
  showScore = false,
}: JobCardProps) {
  const sourceColors = {
    LinkedIn: "accent" as const,
    Naukri: "default" as const,
    Indeed: "success" as const,
  };

  const formatPostedTime = (days: number) => {
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  return (
    <div className="bg-white border border-[#E5E4E0] rounded p-6 transition-all duration-150 hover:border-[#8B0000]">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-serif text-xl font-medium text-[#111111] mb-1">
            {job.title}
          </h3>
          <p className="text-[#6B6B6B]">{job.company}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={sourceColors[job.source]} size="sm">
            {job.source}
          </Badge>
          {showScore && job.matchScore !== undefined && (
            <Badge variant={getScoreBadgeVariant(job.matchScore)} size="sm">
              {job.matchScore}% match
            </Badge>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-[#6B6B6B]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{job.location}</span>
          <span className="text-[#E5E4E0]">|</span>
          <span>{job.mode}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#6B6B6B]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{job.experience} years</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#6B6B6B]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{job.salaryRange}</span>
        </div>
      </div>

      {/* Posted Time */}
      <p className="text-xs text-[#6B6B6B] mb-4">{formatPostedTime(job.postedDaysAgo)}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {job.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 text-xs bg-[#F7F6F3] text-[#6B6B6B] rounded"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 4 && (
          <span className="px-2 py-1 text-xs bg-[#F7F6F3] text-[#6B6B6B] rounded">
            +{job.skills.length - 4}
          </span>
        )}
      </div>

      {/* Status Buttons */}
      {onStatusChange && (
        <div className="mb-4">
          <p className="text-xs text-[#6B6B6B] mb-2">Status</p>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((statusOption) => (
              <button
                key={statusOption}
                onClick={() => onStatusChange(job.id, statusOption)}
                className={getStatusButtonStyle(statusOption, status === statusOption)}
              >
                {statusOption}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="primary" size="sm" onClick={() => onView(job)}>
          View
        </Button>
        <Button
          variant={isSaved ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onSave(job.id)}
        >
          {isSaved ? "Saved" : "Save"}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => onApply(job.applyUrl)}>
          Apply
        </Button>
      </div>
    </div>
  );
}
