export type EventId = 'Dance' | 'Singing' | 'Games' | 'Other Activities';

export type FoodPreference = 'Veg' | 'Non-Veg';

export const ALLOWED_BATCH_NAMES = [
  'AMIZTHA SANJEEVIGAL',
  'TAMIL UYIR SIMIZHGAL',
] as const;

export type BatchName = (typeof ALLOWED_BATCH_NAMES)[number];

export interface DropdownOption {
  value: string;
  label: string;
}

export interface EventItem {
  id: EventId;
  title: string;
  tagline: string;
  accentFrom: string;
  accentTo: string;
  badge: string;
}

export const EVENT_INFO = {
  organization: 'Amizhtha Sanjeevigal',
  eventTitle: 'Freshers Day 2026',
  mainTagline: 'New Face, New Beginning',
  supportingTagline: 'Welcome Future Doctors',
  eventDateDisplay: 'Friday, 18th December 2026',
  // Target midnight IST on Friday, 18th December 2026
  eventDateIso: '2026-12-18T00:00:00+05:30',
} as const;

export const MAX_EVENTS_ALLOWED = 2;

export const EVENT_OPTIONS: readonly EventItem[] = [
  {
    id: 'Dance',
    title: 'Dance',
    tagline: 'Rhythm, spotlight & stage energy',
    accentFrom: '#f43f5e',
    accentTo: '#fb923c',
    badge: 'Stage Groove',
  },
  {
    id: 'Singing',
    title: 'Singing',
    tagline: 'Vocals, melodies & acoustic magic',
    accentFrom: '#38bdf8',
    accentTo: '#818cf8',
    badge: 'Live Vocals',
  },
  {
    id: 'Games',
    title: 'Games',
    tagline: 'Icebreakers, laughs & friendly battles',
    accentFrom: '#34d399',
    accentTo: '#22d3ee',
    badge: 'Fun Arena',
  },
  {
    id: 'Other Activities',
    title: 'Other Activities',
    tagline: 'Unique talents & creative showcases',
    accentFrom: '#f4c95d',
    accentTo: '#fbbf24',
    badge: 'Open Showcase',
  },
] as const;

export const REGISTRATION_CONFIG = {
  // Set VITE_GOOGLE_APPS_SCRIPT_URL in .env once your Apps Script Web App is deployed.
  googleAppsScriptUrl: (import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL as string | undefined)?.trim() || '',

  // Required Batch Name options (full capital letters)
  batchNameOptions: ALLOWED_BATCH_NAMES.map((name) => ({
    value: name,
    label: name,
  })) satisfies DropdownOption[],

  foodOptions: ['Veg', 'Non-Veg'] as readonly FoodPreference[],
} as const;
