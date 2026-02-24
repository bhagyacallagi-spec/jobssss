import { ScoredJob } from "./scoring";

export interface DigestJob {
  id: string;
  title: string;
  company: string;
  location: string;
  experience: string;
  matchScore: number;
  applyUrl: string;
}

export interface DailyDigest {
  date: string;
  jobs: DigestJob[];
  generatedAt: string;
}

export const DIGEST_KEY_PREFIX = "jobTrackerDigest_";

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayKey(): string {
  const today = new Date();
  return `${DIGEST_KEY_PREFIX}${today.toISOString().split("T")[0]}`;
}

/**
 * Get formatted date for display
 */
export function getFormattedDate(): string {
  const today = new Date();
  return today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Generate digest key for a specific date
 */
export function getDigestKey(date: Date): string {
  return `${DIGEST_KEY_PREFIX}${date.toISOString().split("T")[0]}`;
}

/**
 * Select top 10 jobs for digest
 * Sorted by: 1) matchScore descending, 2) postedDaysAgo ascending
 */
export function selectTopJobs(jobs: ScoredJob[]): DigestJob[] {
  const sorted = [...jobs].sort((a, b) => {
    // Primary: matchScore descending
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    // Secondary: postedDaysAgo ascending
    return a.postedDaysAgo - b.postedDaysAgo;
  });

  return sorted.slice(0, 10).map((job) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    experience: job.experience,
    matchScore: job.matchScore,
    applyUrl: job.applyUrl,
  }));
}

/**
 * Generate today's digest
 */
export function generateDigest(jobs: ScoredJob[]): DailyDigest {
  const today = new Date();
  return {
    date: today.toISOString().split("T")[0],
    jobs: selectTopJobs(jobs),
    generatedAt: today.toISOString(),
  };
}

/**
 * Save digest to localStorage
 */
export function saveDigest(digest: DailyDigest): void {
  const key = getDigestKey(new Date(digest.date));
  localStorage.setItem(key, JSON.stringify(digest));
}

/**
 * Load digest from localStorage for a specific date
 */
export function loadDigest(date: Date): DailyDigest | null {
  const key = getDigestKey(date);
  const stored = localStorage.getItem(key);
  if (stored) {
    return JSON.parse(stored);
  }
  return null;
}

/**
 * Load today's digest if it exists
 */
export function loadTodaysDigest(): DailyDigest | null {
  return loadDigest(new Date());
}

/**
 * Check if today's digest exists
 */
export function hasTodaysDigest(): boolean {
  return loadTodaysDigest() !== null;
}

/**
 * Format digest as plain text for clipboard
 */
export function formatDigestAsText(digest: DailyDigest): string {
  const date = new Date(digest.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let text = `Top 10 Jobs For You — 9AM Digest\n`;
  text += `${date}\n`;
  text += `="".repeat(50)}\n\n`;

  digest.jobs.forEach((job, index) => {
    text += `${index + 1}. ${job.title}\n`;
    text += `   Company: ${job.company}\n`;
    text += `   Location: ${job.location}\n`;
    text += `   Experience: ${job.experience} years\n`;
    text += `   Match Score: ${job.matchScore}%\n`;
    text += `   Apply: ${job.applyUrl}\n\n`;
  });

  text += `—\n`;
  text += `This digest was generated based on your preferences.\n`;

  return text;
}

/**
 * Format digest as HTML for email
 */
export function formatDigestAsHtml(digest: DailyDigest): string {
  const date = new Date(digest.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let html = `<h2>Top 10 Jobs For You — 9AM Digest</h2>`;
  html += `<p>${date}</p>`;
  html += `<hr/>`;

  digest.jobs.forEach((job, index) => {
    html += `<div style="margin-bottom: 20px;">`;
    html += `<h3>${index + 1}. ${job.title}</h3>`;
    html += `<p><strong>Company:</strong> ${job.company}<br/>`;
    html += `<strong>Location:</strong> ${job.location}<br/>`;
    html += `<strong>Experience:</strong> ${job.experience} years<br/>`;
    html += `<strong>Match Score:</strong> ${job.matchScore}%<br/>`;
    html += `<a href="${job.applyUrl}">Apply Now</a></p>`;
    html += `</div>`;
  });

  html += `<hr/>`;
  html += `<p><em>This digest was generated based on your preferences.</em></p>`;

  return html;
}

/**
 * Create mailto link for email draft
 */
export function createEmailDraft(digest: DailyDigest): string {
  const subject = encodeURIComponent("My 9AM Job Digest");
  const body = encodeURIComponent(formatDigestAsText(digest));
  return `mailto:?subject=${subject}&body=${body}`;
}
