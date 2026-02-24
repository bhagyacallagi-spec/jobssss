export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";

export interface StatusUpdate {
  jobId: string;
  status: JobStatus;
  timestamp: string;
}

export const STATUS_KEY = "jobTrackerStatus";
export const STATUS_HISTORY_KEY = "jobTrackerStatusHistory";

export const statusOptions: JobStatus[] = ["Not Applied", "Applied", "Rejected", "Selected"];

/**
 * Get status badge color variant
 */
export function getStatusBadgeVariant(status: JobStatus): "default" | "accent" | "warning" | "success" {
  switch (status) {
    case "Not Applied":
      return "default";
    case "Applied":
      return "accent";
    case "Rejected":
      return "warning";
    case "Selected":
      return "success";
    default:
      return "default";
  }
}

/**
 * Get status button style
 */
export function getStatusButtonStyle(status: JobStatus, isActive: boolean): string {
  const baseStyle = "px-3 py-1.5 text-sm font-medium rounded transition-all duration-150";
  
  if (isActive) {
    switch (status) {
      case "Not Applied":
        return `${baseStyle} bg-[#F7F6F3] text-[#111111] border border-[#E5E4E0]`;
      case "Applied":
        return `${baseStyle} bg-[#8B0000] text-white border border-[#8B0000]`;
      case "Rejected":
        return `${baseStyle} bg-[#B8860B] text-white border border-[#B8860B]`;
      case "Selected":
        return `${baseStyle} bg-[#4A7C59] text-white border border-[#4A7C59]`;
    }
  }
  
  return `${baseStyle} bg-white text-[#6B6B6B] border border-[#E5E4E0] hover:border-[#111111]`;
}

/**
 * Load all job statuses from localStorage
 */
export function loadJobStatuses(): Record<string, JobStatus> {
  if (typeof window === "undefined") return {};
  
  const stored = localStorage.getItem(STATUS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {};
}

/**
 * Get status for a specific job
 */
export function getJobStatus(jobId: string): JobStatus {
  const statuses = loadJobStatuses();
  return statuses[jobId] || "Not Applied";
}

/**
 * Save status for a job
 */
export function saveJobStatus(jobId: string, status: JobStatus): void {
  const statuses = loadJobStatuses();
  statuses[jobId] = status;
  localStorage.setItem(STATUS_KEY, JSON.stringify(statuses));
  
  // Also add to history
  addStatusUpdate(jobId, status);
}

/**
 * Load status history from localStorage
 */
export function loadStatusHistory(): StatusUpdate[] {
  if (typeof window === "undefined") return [];
  
  const stored = localStorage.getItem(STATUS_HISTORY_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}

/**
 * Add a status update to history
 */
export function addStatusUpdate(jobId: string, status: JobStatus): void {
  const history = loadStatusHistory();
  const update: StatusUpdate = {
    jobId,
    status,
    timestamp: new Date().toISOString(),
  };
  
  // Add to beginning, keep only last 20 updates
  history.unshift(update);
  const trimmed = history.slice(0, 20);
  
  localStorage.setItem(STATUS_HISTORY_KEY, JSON.stringify(trimmed));
}

/**
 * Get recent status updates (last 10)
 */
export function getRecentStatusUpdates(limit: number = 10): StatusUpdate[] {
  const history = loadStatusHistory();
  return history.slice(0, limit);
}

/**
 * Clear all statuses (for testing)
 */
export function clearAllStatuses(): void {
  localStorage.removeItem(STATUS_KEY);
  localStorage.removeItem(STATUS_HISTORY_KEY);
}
