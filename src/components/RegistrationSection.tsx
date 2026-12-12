import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
  Check,
  Utensils,
  Ticket,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  ALLOWED_BATCH_NAMES,
  EVENT_INFO,
  EVENT_OPTIONS,
  MAX_EVENTS_ALLOWED,
  REGISTRATION_CONFIG,
  type BatchName,
  type EventId,
  type FoodPreference,
} from '../config/registrationConfig';

interface RegistrationSectionProps {
  selectedEvents: EventId[];
  onToggleEvent: (eventId: EventId) => void;
  onClearEvents: () => void;
}

interface FormState {
  studentName: string;
  batch: BatchName | '';
  mobile: string;
  email: string;
  foodPreference: FoodPreference | '';
}

interface SubmitResult {
  type: 'success' | 'error' | 'config-missing';
  message: string;
  registrationId?: string;
  payloadPreview?: string;
}

const STORAGE_KEY = 'as_freshers_2026_submitted';

function getSubmittedSet(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function recordSubmission(mobile: string, email: string) {
  try {
    const existing = getSubmittedSet();
    const updated = Array.from(new Set([...existing, mobile, email.toLowerCase()]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

function isAllowedBatchName(value: string): value is BatchName {
  return (ALLOWED_BATCH_NAMES as readonly string[]).includes(value.trim());
}

export function RegistrationSection({
  selectedEvents,
  onToggleEvent,
  onClearEvents,
}: RegistrationSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    studentName: '',
    batch: '',
    mobile: '',
    email: '',
    foodPreference: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);

  const maxReached = selectedEvents.length >= MAX_EVENTS_ALLOWED;
  const endpointConfigured = Boolean(REGISTRATION_CONFIG.googleAppsScriptUrl);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    const trimmedName = form.studentName.trim();
    const normalizedBatch = form.batch.trim();
    const normalizedMobile = form.mobile.replace(/\D/g, '');
    const normalizedEmail = form.email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      errors.studentName = 'Please enter your full name (at least 2 characters).';
    }
    if (!normalizedBatch || !isAllowedBatchName(normalizedBatch)) {
      errors.batch = 'Please select a valid Batch Name.';
    }
    if (!/^\d{10}$/.test(normalizedMobile)) {
      errors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (selectedEvents.length < 1) {
      errors.events = 'Please choose at least 1 event (maximum 2).';
    } else if (selectedEvents.length > MAX_EVENTS_ALLOWED) {
      errors.events = `You can participate in a maximum of ${MAX_EVENTS_ALLOWED} events only.`;
    }
    if (!form.foodPreference) {
      errors.foodPreference = 'Please choose Veg or Non-Veg.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    if (isSubmitting) return;
    if (!validate()) return;
    const normalizedBatch = form.batch.trim();
    if (!normalizedBatch || !isAllowedBatchName(normalizedBatch)) return;

    const normalizedMobile = form.mobile.replace(/\D/g, '');
    const normalizedEmail = form.email.trim().toLowerCase();

    // Client-side duplicate check
    const alreadySubmitted = getSubmittedSet();
    if (
      alreadySubmitted.includes(normalizedMobile) ||
      alreadySubmitted.includes(normalizedEmail)
    ) {
      setSubmitResult({
        type: 'error',
        message:
          'This mobile number or email has already submitted a registration from this browser.',
      });
      return;
    }

    const payload = {
      studentName: form.studentName.trim(),
      batch: normalizedBatch,
      mobile: normalizedMobile,
      email: normalizedEmail,
      events: selectedEvents.slice(0, MAX_EVENTS_ALLOWED),
      foodPreference: form.foodPreference,
    };

    if (!endpointConfigured) {
      setSubmitResult({
        type: 'config-missing',
        message:
          'All form validations passed! However, Google Sheets integration is not active yet because VITE_GOOGLE_APPS_SCRIPT_URL is not configured in .env. Deploy google-apps-script/Code.gs and add the Web App URL to save live registrations.',
        payloadPreview: JSON.stringify(payload, null, 2),
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(REGISTRATION_CONFIG.googleAppsScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = (await response.json()) as {
        ok?: boolean;
        registrationId?: string;
        message?: string;
        error?: string;
      };

      if (!result.ok) {
        setSubmitResult({
          type: 'error',
          message: result.error || 'Could not save your registration. Please try again.',
        });
        return;
      }

      recordSubmission(normalizedMobile, normalizedEmail);
      setSubmitResult({
        type: 'success',
        registrationId: result.registrationId,
        message:
          result.message || 'Your Freshers Day 2026 registration has been saved to Google Sheets!',
      });

      setForm({
        studentName: '',
        batch: '',
        mobile: '',
        email: '',
        foodPreference: '',
      });
      onClearEvents();
      setFieldErrors({});
    } catch {
      setSubmitResult({
        type: 'error',
        message:
          'Unable to reach the registration server. Check your internet connection or Google Apps Script deployment permissions.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="register" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="font-mono-tech inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs tracking-[0.2em] text-amber-300 uppercase">
            Registration
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Claim Your <span className="font-display italic text-gold-gradient">Freshers Pass</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Complete your registration directly here. Choose your Batch Name, pick 1 or 2 events,
            and watch your digital Freshers Pass update live.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Live Digital Gala Pass Preview */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Ticket className="h-5 w-5 text-amber-300" />
                  <span className="font-mono-tech text-xs tracking-widest text-amber-200 uppercase">
                    Live Pass Preview
                  </span>
                </div>
                <span className="font-mono-tech rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] text-cyan-200">
                  PASS 2026
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="block text-[11px] tracking-wider text-slate-400 uppercase">
                    Future Doctor
                  </span>
                  <p className="mt-0.5 truncate text-2xl font-bold text-white">
                    {form.studentName.trim() || 'Your Name Here'}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <span className="block text-xs text-slate-400">Batch Name</span>
                  <span className="font-mono-tech mt-0.5 block text-sm font-semibold text-white">
                    {form.batch || 'Not selected'}
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Selected Events</span>
                    <span className="font-mono-tech font-bold text-amber-300">
                      {selectedEvents.length} / {MAX_EVENTS_ALLOWED}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedEvents.length === 0 ? (
                      <span className="text-xs text-slate-500 italic">
                        Pick 1 or 2 events from the list
                      </span>
                    ) : (
                      selectedEvents.map((ev) => (
                        <span
                          key={ev}
                          className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200"
                        >
                          <Sparkles className="h-3 w-3" />
                          {ev}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs">
                  <span className="flex items-center gap-2 text-slate-400">
                    <Utensils className="h-3.5 w-3.5 text-cyan-300" />
                    Food Preference
                  </span>
                  <span className="font-semibold text-white">
                    {form.foodPreference || 'Not chosen'}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-dashed border-white/15 pt-4 text-center text-[11px] text-slate-400">
                {EVENT_INFO.organization} • {EVENT_INFO.eventDateDisplay}
              </div>
            </div>
          </motion.div>

          {/* Right: Registration Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              {!endpointConfigured && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-4 text-xs text-cyan-100">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <div>
                    <p className="font-semibold">Google Sheets Endpoint Pending Configuration</p>
                    <p className="mt-0.5 text-cyan-200/80">
                      You can test all validations and the 2-event limit now. To save live entries
                      to Google Sheets, deploy{' '}
                      <code className="rounded bg-black/40 px-1 py-0.5">
                        google-apps-script/Code.gs
                      </code>{' '}
                      and set{' '}
                      <code className="rounded bg-black/40 px-1 py-0.5">
                        VITE_GOOGLE_APPS_SCRIPT_URL
                      </code>{' '}
                      in <code className="rounded bg-black/40 px-1 py-0.5">.env</code>.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Student Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="studentName"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Student Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, studentName: e.target.value }));
                      setFieldErrors((prev) => ({ ...prev, studentName: '' }));
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#060a16] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
                  />
                  {fieldErrors.studentName && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.studentName}</p>
                  )}
                </div>

                {/* Batch Name Dropdown */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="batch"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Batch Name <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="batch"
                    name="batch"
                    required
                    value={form.batch}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      setForm((prev) => ({
                        ...prev,
                        batch: isAllowedBatchName(val) ? val : '',
                      }));
                      setFieldErrors((prev) => ({ ...prev, batch: '' }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#060a16] px-4 py-3 text-sm text-white transition focus:border-amber-400 focus:outline-none"
                  >
                    <option value="">Select Batch Name</option>
                    {REGISTRATION_CONFIG.batchNameOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.batch && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.batch}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Mobile Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={form.mobile}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setForm((prev) => ({ ...prev, mobile: digits }));
                      setFieldErrors((prev) => ({ ...prev, mobile: '' }));
                    }}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#060a16] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
                  />
                  {fieldErrors.mobile && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.mobile}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      setFieldErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#060a16] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Event Selection (Max 2 strictly enforced) */}
              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                    Event Selection (1 or 2 Events) <span className="text-rose-400">*</span>
                  </label>
                  <span
                    data-testid="event-counter"
                    className={`font-mono-tech rounded-full px-3 py-1 text-xs font-bold ${
                      maxReached
                        ? 'border border-amber-400/50 bg-amber-400/20 text-amber-200'
                        : 'border border-white/15 bg-white/5 text-cyan-200'
                    }`}
                  >
                    {selectedEvents.length} / {MAX_EVENTS_ALLOWED} Selected
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {EVENT_OPTIONS.map((ev) => {
                    const isSelected = selectedEvents.includes(ev.id);
                    const isDisabled = !isSelected && maxReached;

                    return (
                      <button
                        key={ev.id}
                        type="button"
                        disabled={isDisabled}
                        aria-pressed={isSelected}
                        onClick={() => {
                          onToggleEvent(ev.id);
                          setFieldErrors((prev) => ({ ...prev, events: '' }));
                        }}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isSelected
                            ? 'border-amber-400 bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(244,201,93,0.3)]'
                            : isDisabled
                              ? 'cursor-not-allowed border-white/5 bg-white/5 text-slate-500 opacity-50'
                              : 'border-white/15 bg-[#060a16] text-slate-200 hover:border-amber-400/50 hover:text-white'
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 shrink-0" />
                        ) : isDisabled ? (
                          <Lock className="h-3.5 w-3.5 shrink-0" />
                        ) : null}
                        <span>{ev.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Friendly Dynamic Feedback */}
                <p
                  data-testid="event-feedback"
                  className={`mt-2 text-xs ${
                    maxReached ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {selectedEvents.length === 0 &&
                    'Select 1 or 2 events you want to join. (1 event is also valid!)'}
                  {selectedEvents.length === 1 &&
                    'Great choice! You can pick 1 more event or register with just this one.'}
                  {maxReached &&
                    'Maximum of 2 events selected. Remove a selected event to pick another.'}
                </p>

                {fieldErrors.events && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.events}</p>
                )}
              </div>

              {/* Food Preference (Veg / Non-Veg) */}
              <div className="mt-6">
                <span className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Food Preference <span className="text-rose-400">*</span>
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {REGISTRATION_CONFIG.foodOptions.map((food) => {
                    const active = form.foodPreference === food;
                    return (
                      <button
                        key={food}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setForm((prev) => ({ ...prev, foodPreference: food }));
                          setFieldErrors((prev) => ({ ...prev, foodPreference: '' }));
                        }}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          active
                            ? food === 'Veg'
                              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                              : 'border-rose-400 bg-rose-500/20 text-rose-200'
                            : 'border-white/15 bg-[#060a16] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            food === 'Veg' ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        />
                        <span>{food}</span>
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.foodPreference && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.foodPreference}</p>
                )}
              </div>

              {/* Submit Result Banner */}
              {submitResult && (
                <div
                  role="status"
                  className={`mt-6 rounded-2xl border p-4 text-sm ${
                    submitResult.type === 'success'
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                      : submitResult.type === 'config-missing'
                        ? 'border-amber-400/40 bg-amber-400/10 text-amber-100'
                        : 'border-rose-400/40 bg-rose-500/15 text-rose-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submitResult.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{submitResult.message}</p>
                      {submitResult.registrationId && (
                        <p className="font-mono-tech mt-1 text-xs text-emerald-200">
                          Registration ID: {submitResult.registrationId}
                        </p>
                      )}
                      {submitResult.payloadPreview && (
                        <pre className="font-mono-tech mt-3 overflow-x-auto rounded-xl bg-black/50 p-3 text-[11px] text-amber-200">
                          {submitResult.payloadPreview}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 px-6 py-4 text-sm font-bold tracking-wide text-slate-950 shadow-[0_12px_36px_rgba(244,201,93,0.3)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving Registration...</span>
                  </>
                ) : (
                  <span>Complete Registration</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
