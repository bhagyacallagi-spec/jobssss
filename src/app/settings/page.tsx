"use client";

import { useState, useEffect } from "react";
import { Card, Button, Input } from "@/components/ui";
import {
  UserPreferences,
  PREFERENCES_KEY,
  defaultPreferences,
  locations,
  modes,
  experienceLevels,
} from "@/lib/preferences";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [saved, setSaved] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(PREFERENCES_KEY);
    if (stored) {
      setPreferences({ ...defaultPreferences, ...JSON.parse(stored) });
    }
  }, []);

  // Handle input changes
  const handleChange = (key: keyof UserPreferences, value: string | string[] | number) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  // Handle multi-select for locations
  const handleLocationToggle = (location: string) => {
    setPreferences((prev) => {
      const newLocations = prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter((l) => l !== location)
        : [...prev.preferredLocations, location];
      return { ...prev, preferredLocations: newLocations };
    });
    setSaved(false);
  };

  // Handle multi-select for modes
  const handleModeToggle = (mode: string) => {
    setPreferences((prev) => {
      const newModes = prev.preferredMode.includes(mode)
        ? prev.preferredMode.filter((m) => m !== mode)
        : [...prev.preferredMode, mode];
      return { ...prev, preferredMode: newModes };
    });
    setSaved(false);
  };

  // Save preferences
  const handleSave = () => {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Reset preferences
  const handleReset = () => {
    setPreferences(defaultPreferences);
    localStorage.removeItem(PREFERENCES_KEY);
    setSaved(false);
  };

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#F7F6F3]">
      <div className="w-full py-10 border-b border-[#E5E4E0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h1 className="font-serif text-4xl font-medium text-[#111111] tracking-tight">
            Settings
          </h1>
          <p className="mt-3 text-lg text-[#6B6B6B] max-w-[720px]">
            Configure your job preferences to receive personalized matches.
          </p>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="max-w-2xl">
          <Card padding="lg">
            <div className="space-y-8">
              {/* Role Keywords */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Role Keywords
                </h2>
                <Input
                  label="Job Titles"
                  placeholder="e.g., Developer, Engineer, Analyst"
                  value={preferences.roleKeywords}
                  onChange={(e) => handleChange("roleKeywords", e.target.value)}
                  helperText="Enter keywords separated by commas. Used for matching job titles and descriptions."
                />
              </div>

              {/* Preferred Locations */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Preferred Locations
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {locations.map((location) => (
                    <label
                      key={location}
                      className={`flex items-center gap-3 p-3 border rounded cursor-pointer transition-colors duration-150 ${
                        preferences.preferredLocations.includes(location)
                          ? "border-[#8B0000] bg-[#8B0000]/5"
                          : "border-[#E5E4E0] hover:border-[#8B0000]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={preferences.preferredLocations.includes(location)}
                        onChange={() => handleLocationToggle(location)}
                        className="w-4 h-4 accent-[#8B0000]"
                      />
                      <span className="text-[#111111] text-sm">{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Preferred Mode */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Preferred Work Mode
                </h2>
                <div className="flex flex-wrap gap-3">
                  {modes.map((mode) => (
                    <label
                      key={mode}
                      className={`flex items-center gap-3 p-4 border rounded cursor-pointer transition-colors duration-150 ${
                        preferences.preferredMode.includes(mode)
                          ? "border-[#8B0000] bg-[#8B0000]/5"
                          : "border-[#E5E4E0] hover:border-[#8B0000]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={preferences.preferredMode.includes(mode)}
                        onChange={() => handleModeToggle(mode)}
                        className="w-4 h-4 accent-[#8B0000]"
                      />
                      <span className="text-[#111111]">{mode}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Experience Level
                </h2>
                <select
                  value={preferences.experienceLevel}
                  onChange={(e) => handleChange("experienceLevel", e.target.value)}
                  className="w-full px-4 py-3 border border-[#E5E4E0] rounded text-[#111111] focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
                >
                  <option value="">Select experience level</option>
                  {experienceLevels.map((level) => (
                    <option key={level} value={level}>
                      {level === "Fresher" ? "Fresher" : `${level} years`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Skills */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Your Skills
                </h2>
                <Input
                  label="Technical Skills"
                  placeholder="e.g., React, Python, Java, SQL"
                  value={preferences.skills}
                  onChange={(e) => handleChange("skills", e.target.value)}
                  helperText="Enter skills separated by commas. Used for matching job requirements."
                />
              </div>

              {/* Min Match Score */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[#111111] mb-4">
                  Minimum Match Score
                </h2>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={preferences.minMatchScore}
                    onChange={(e) => handleChange("minMatchScore", parseInt(e.target.value))}
                    className="w-full accent-[#8B0000]"
                  />
                  <div className="flex justify-between text-sm text-[#6B6B6B]">
                    <span>0</span>
                    <span className="font-medium text-[#111111]">{preferences.minMatchScore}</span>
                    <span>100</span>
                  </div>
                  <p className="text-sm text-[#6B6B6B]">
                    Jobs with match scores below this threshold will be hidden when "Show only matches" is enabled.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-[#E5E4E0]">
                <Button variant="primary" size="md" onClick={handleSave}>
                  {saved ? "Saved!" : "Save Preferences"}
                </Button>
                <Button variant="secondary" size="md" onClick={handleReset}>
                  Reset
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
