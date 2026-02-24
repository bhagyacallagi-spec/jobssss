export interface UserPreferences {
  roleKeywords: string;
  preferredLocations: string[];
  preferredMode: string[];
  experienceLevel: string;
  skills: string;
  minMatchScore: number;
}

export const PREFERENCES_KEY = "jobTrackerPreferences";

export const defaultPreferences: UserPreferences = {
  roleKeywords: "",
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: "",
  skills: "",
  minMatchScore: 40,
};

export const locations = [
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Mumbai",
  "Gurgaon",
  "Noida",
  "Delhi",
  "Kolkata",
  "Faridabad",
  "Remote",
];

export const modes = ["Remote", "Hybrid", "Onsite"];

export const experienceLevels = ["Fresher", "0-1", "1-3", "3-5"];
