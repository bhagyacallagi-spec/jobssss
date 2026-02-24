"use client";

import { Job } from "@/lib/jobs";
import { Button, Badge } from "@/components/ui";

interface JobModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (jobId: string) => void;
  isSaved: boolean;
}

export default function JobModal({
  job,
  isOpen,
  onClose,
  onSave,
  isSaved,
}: JobModalProps) {
  if (!isOpen || !job) return null;

  const sourceColors = {
    LinkedIn: "accent" as const,
    Naukri: "default" as const,
    Indeed: "success" as const,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#111111]/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E5E4E0] p-6 flex items-start justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#111111] mb-2">
              {job.title}
            </h2>
            <p className="text-[#6B6B6B]">{job.company}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#6B6B6B] hover:text-[#111111] transition-colors duration-150"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Info */}
          <div className="flex flex-wrap gap-4">
            <Badge variant={sourceColors[job.source]}>{job.source}</Badge>
            <span className="text-sm text-[#6B6B6B]">{job.location} | {job.mode}</span>
            <span className="text-sm text-[#6B6B6B]">{job.experience} years</span>
            <span className="text-sm text-[#6B6B6B]">{job.salaryRange}</span>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#111111] mb-3">
              Description
            </h3>
            <p className="text-[#6B6B6B] leading-relaxed">{job.description}</p>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#111111] mb-3">
              Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-[#F7F6F3] text-[#111111] rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Posted */}
          <p className="text-sm text-[#6B6B6B]">
            Posted {job.postedDaysAgo === 0 ? "today" : `${job.postedDaysAgo} days ago`}
          </p>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-[#E5E4E0] p-6 flex gap-3">
          <Button
            variant={isSaved ? "secondary" : "primary"}
            onClick={() => onSave(job.id)}
          >
            {isSaved ? "Saved" : "Save Job"}
          </Button>
          <Button
            variant="primary"
            onClick={() => window.open(job.applyUrl, "_blank")}
          >
            Apply Now
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
