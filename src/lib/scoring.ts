import { Job } from "./jobs";
import { UserPreferences } from "./preferences";

export interface ScoredJob extends Job {
  matchScore: number;
}

/**
 * Calculate match score for a job based on user preferences
 * 
 * Scoring Rules:
 * +25 if any roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5 if postedDaysAgo <= 2
 * +5 if source is LinkedIn
 * 
 * Cap score at 100
 */
export function calculateMatchScore(
  job: Job,
  preferences: UserPreferences
): number {
  let score = 0;

  // Parse keywords and skills
  const roleKeywords = preferences.roleKeywords
    .split(",")
    .map((k) => k.trim().toLowerCase())
    .filter((k) => k.length > 0);

  const userSkills = preferences.skills
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);

  const jobTitle = job.title.toLowerCase();
  const jobDescription = job.description.toLowerCase();

  // +25 if any roleKeyword appears in job.title
  if (roleKeywords.length > 0) {
    const titleMatch = roleKeywords.some((keyword) =>
      jobTitle.includes(keyword)
    );
    if (titleMatch) score += 25;

    // +15 if any roleKeyword appears in job.description
    const descMatch = roleKeywords.some((keyword) =>
      jobDescription.includes(keyword)
    );
    if (descMatch) score += 15;
  }

  // +15 if job.location matches preferredLocations
  if (
    preferences.preferredLocations.length > 0 &&
    preferences.preferredLocations.includes(job.location)
  ) {
    score += 15;
  }

  // +10 if job.mode matches preferredMode
  if (
    preferences.preferredMode.length > 0 &&
    preferences.preferredMode.includes(job.mode)
  ) {
    score += 10;
  }

  // +10 if job.experience matches experienceLevel
  if (
    preferences.experienceLevel &&
    job.experience === preferences.experienceLevel
  ) {
    score += 10;
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
    const skillMatch = userSkills.some((skill) =>
      jobSkillsLower.some((jobSkill) => jobSkill.includes(skill))
    );
    if (skillMatch) score += 15;
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === "LinkedIn") {
    score += 5;
  }

  // Cap at 100
  return Math.min(score, 100);
}

/**
 * Get badge variant based on match score
 * 80-100: green (success)
 * 60-79: amber (warning)
 * 40-59: neutral (default)
 * <40: subtle grey
 */
export function getScoreBadgeVariant(score: number): "success" | "warning" | "default" | "subtle" {
  if (score >= 80) return "success";
  if (score >= 60) return "warning";
  if (score >= 40) return "default";
  return "subtle";
}

/**
 * Score all jobs against user preferences
 */
export function scoreJobs(
  jobs: Job[],
  preferences: UserPreferences
): ScoredJob[] {
  return jobs.map((job) => ({
    ...job,
    matchScore: calculateMatchScore(job, preferences),
  }));
}
