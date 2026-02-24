"use client";

interface FilterBarProps {
  filters: {
    keyword: string;
    location: string;
    mode: string;
    experience: string;
    source: string;
    status: string;
    sort: string;
  };
  onFilterChange: (key: string, value: string) => void;
  showOnlyMatches?: boolean;
  onToggleMatches?: () => void;
  hasPreferences?: boolean;
  showStatusFilter?: boolean;
}

export default function FilterBar({ 
  filters, 
  onFilterChange,
  showOnlyMatches = false,
  onToggleMatches,
  hasPreferences = false,
  showStatusFilter = false,
}: FilterBarProps) {
  const locations = ["All", "Bangalore", "Hyderabad", "Chennai", "Pune", "Mumbai", "Gurgaon", "Noida", "Delhi", "Kolkata", "Faridabad", "Remote"];
  const modes = ["All", "Remote", "Hybrid", "Onsite"];
  const experiences = ["All", "Fresher", "0-1", "1-3", "3-5"];
  const sources = ["All", "LinkedIn", "Naukri", "Indeed"];
  const statuses = ["All", "Not Applied", "Applied", "Rejected", "Selected"];
  const sorts = ["Latest", "Match Score", "Salary: Low to High", "Salary: High to Low"];

  return (
    <div className="bg-white border border-[#E5E4E0] rounded p-6 mb-6">
      {/* Toggle for Show Only Matches */}
      {hasPreferences && onToggleMatches && (
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#E5E4E0]">
          <button
            onClick={onToggleMatches}
            className={`relative w-12 h-6 rounded-full transition-colors duration-150 ${
              showOnlyMatches ? "bg-[#8B0000]" : "bg-[#E5E4E0]"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-150 ${
                showOnlyMatches ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span className="text-sm font-medium text-[#111111]">
            Show only jobs above my threshold
          </span>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Keyword Search */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Search
          </label>
          <input
            type="text"
            placeholder="Title or company"
            value={filters.keyword}
            onChange={(e) => onFilterChange("keyword", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => onFilterChange("location", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc === "All" ? "" : loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Mode */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Mode
          </label>
          <select
            value={filters.mode}
            onChange={(e) => onFilterChange("mode", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
          >
            {modes.map((mode) => (
              <option key={mode} value={mode === "All" ? "" : mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Experience
          </label>
          <select
            value={filters.experience}
            onChange={(e) => onFilterChange("experience", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
          >
            {experiences.map((exp) => (
              <option key={exp} value={exp === "All" ? "" : exp}>
                {exp === "0-1" ? "0-1 years" : exp === "1-3" ? "1-3 years" : exp === "3-5" ? "3-5 years" : exp}
              </option>
            ))}
          </select>
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Source
          </label>
          <select
            value={filters.source}
            onChange={(e) => onFilterChange("source", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
          >
            {sources.map((src) => (
              <option key={src} value={src === "All" ? "" : src}>
                {src}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        {showStatusFilter && (
          <div>
            <label className="block text-sm font-medium text-[#111111] mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => onFilterChange("status", e.target.value)}
              className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
            >
              {statuses.map((status) => (
                <option key={status} value={status === "All" ? "" : status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-[#111111] mb-2">
            Sort By
          </label>
          <select
            value={filters.sort}
            onChange={(e) => onFilterChange("sort", e.target.value)}
            className="w-full px-3 py-2 border border-[#E5E4E0] rounded text-sm focus:outline-none focus:border-[#8B0000] transition-colors duration-150 bg-white"
          >
            {sorts.map((sort) => (
              <option key={sort} value={sort}>
                {sort}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
