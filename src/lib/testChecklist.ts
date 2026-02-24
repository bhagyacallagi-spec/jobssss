export interface TestItem {
  id: string;
  label: string;
  tooltip: string;
  checked: boolean;
}

export const TEST_CHECKLIST_KEY = "jobTrackerTestStatus";

export const defaultTestItems: TestItem[] = [
  {
    id: "preferences-persist",
    label: "Preferences persist after refresh",
    tooltip: "Set preferences in Settings, refresh page, verify they remain",
    checked: false,
  },
  {
    id: "match-score",
    label: "Match score calculates correctly",
    tooltip: "Check that job cards show match scores based on your preferences",
    checked: false,
  },
  {
    id: "show-matches-toggle",
    label: '"Show only matches" toggle works',
    tooltip: "Toggle the switch and verify only jobs above threshold are shown",
    checked: false,
  },
  {
    id: "save-persist",
    label: "Save job persists after refresh",
    tooltip: "Save a job, refresh page, verify it remains in Saved Jobs",
    checked: false,
  },
  {
    id: "apply-new-tab",
    label: "Apply opens in new tab",
    tooltip: "Click Apply button and verify it opens in a new browser tab",
    checked: false,
  },
  {
    id: "status-persist",
    label: "Status update persists after refresh",
    tooltip: "Change job status, refresh page, verify status remains",
    checked: false,
  },
  {
    id: "status-filter",
    label: "Status filter works correctly",
    tooltip: "Use Status filter dropdown and verify only matching jobs show",
    checked: false,
  },
  {
    id: "digest-top10",
    label: "Digest generates top 10 by score",
    tooltip: "Generate digest and verify top 10 highest match score jobs appear",
    checked: false,
  },
  {
    id: "digest-persist",
    label: "Digest persists for the day",
    tooltip: "Generate digest, refresh page, verify same digest loads",
    checked: false,
  },
  {
    id: "no-console-errors",
    label: "No console errors on main pages",
    tooltip: "Open browser console and verify no errors on Dashboard, Saved, Digest pages",
    checked: false,
  },
];

/**
 * Load test checklist from localStorage
 */
export function loadTestChecklist(): TestItem[] {
  if (typeof window === "undefined") return defaultTestItems;

  const stored = localStorage.getItem(TEST_CHECKLIST_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Merge with default items to ensure all items exist
      return defaultTestItems.map((defaultItem) => {
        const storedItem = parsed.find((item: TestItem) => item.id === defaultItem.id);
        return storedItem ? { ...defaultItem, checked: storedItem.checked } : defaultItem;
      });
    } catch {
      return defaultTestItems;
    }
  }
  return defaultTestItems;
}

/**
 * Save test checklist to localStorage
 */
export function saveTestChecklist(items: TestItem[]): void {
  localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(items));
}

/**
 * Toggle a test item's checked state
 */
export function toggleTestItem(items: TestItem[], id: string): TestItem[] {
  const updated = items.map((item) =>
    item.id === id ? { ...item, checked: !item.checked } : item
  );
  saveTestChecklist(updated);
  return updated;
}

/**
 * Get count of passed tests
 */
export function getPassedCount(items: TestItem[]): number {
  return items.filter((item) => item.checked).length;
}

/**
 * Check if all tests are passed
 */
export function areAllTestsPassed(items: TestItem[]): boolean {
  return items.every((item) => item.checked);
}

/**
 * Reset all tests to unchecked
 */
export function resetTestChecklist(): TestItem[] {
  const reset = defaultTestItems.map((item) => ({ ...item, checked: false }));
  saveTestChecklist(reset);
  return reset;
}

/**
 * Clear test checklist from localStorage
 */
export function clearTestChecklist(): void {
  localStorage.removeItem(TEST_CHECKLIST_KEY);
}
