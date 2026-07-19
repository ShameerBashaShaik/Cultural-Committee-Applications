"use client";

import { useState, type FormEvent } from "react";
import {
  FORM_ENTRIES,
  GOOGLE_FORM_ACTION_URL,
  MOBILE_NUMBER_REGEX,
  ROLL_NUMBER_REGEX,
} from "@/lib/formConfig";
import { signOut } from "next-auth/react";
import StatusModal from "./StatusModal";

type Gender = "Male" | "Female" | "";
type YearOfStudy = "UG2" | "UG3" | "UG4" | "";

type FormState = {
  fullName: string;
  rollNumber: string;
  gender: Gender;
  yearOfStudy: YearOfStudy;
  mobileNumber: string;
  whyJoin: string;
  commitments: string;
  contributions: string;
};

const initialState: FormState = {
  fullName: "",
  rollNumber: "",
  gender: "",
  yearOfStudy: "",
  mobileNumber: "",
  whyJoin: "",
  commitments: "",
  contributions: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): Errors {
  const errors: Errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = "Enter your full name (at least 3 characters).";
  }

  if (!values.rollNumber.trim()) {
    errors.rollNumber = "Roll number is required.";
  } else if (!ROLL_NUMBER_REGEX.test(values.rollNumber.trim().toUpperCase())) {
    errors.rollNumber = "Format must be S202XXXXXXXX, e.g. S20240010222.";
  }

  if (!values.gender) {
    errors.gender = "Please select your gender.";
  }

  if (!values.yearOfStudy) {
    errors.yearOfStudy = "Please select your year of study.";
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = "Mobile number is required.";
  } else if (!MOBILE_NUMBER_REGEX.test(values.mobileNumber.trim())) {
    errors.mobileNumber = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!values.whyJoin.trim()) {
    errors.whyJoin = "This field is required.";
  } else if (values.whyJoin.trim().length < 10) {
    errors.whyJoin = "Please write at least 20 characters.";
  }

  if (!values.commitments.trim()) {
    errors.commitments = "This field is required.";
  } else if (values.commitments.trim().length < 10) {
    errors.commitments = "Please write at least 20 characters.";
  }

  if (!values.contributions.trim()) {
    errors.contributions = "This field is required.";
  } else if (values.contributions.trim().length < 10) {
    errors.contributions = "Please write at least 20 characters.";
  }

  return errors;
}

export default function ApplicationForm({
  email,
  onSubmitted,
}: {
  email: string;
  onSubmitted: () => void;
}) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [statusModal, setStatusModal] = useState({
  open: false,
  title: "",
  message: "",
});

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function markTouched(key: keyof FormState) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  async function handleSubmit(e: FormEvent) {
  e.preventDefault();

  const validationErrors = validate(values);
  setErrors(validationErrors);
  setTouched({
    fullName: true,
    rollNumber: true,
    gender: true,
    yearOfStudy: true,
    mobileNumber: true,
    whyJoin: true,
    commitments: true,
    contributions: true,
  });

  if (Object.keys(validationErrors).length > 0) {
    const firstErrorKey = Object.keys(validationErrors)[0];
    document
      .querySelector(`[data-field="${firstErrorKey}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  setSubmitting(true);
  setSubmitError(false);

  try {
    // Check if this email has already submitted
    const response = await fetch(
      "https://script.google.com/macros/s/AKfycby8n6XXK8yPsspO9FWHAgZr_FyPPqrNSsOgBkQo3JaAV5MndTPzV9z6Y7wTHAd2XW7AUA/exec?email=" +
        encodeURIComponent(email)
    );

    const result = await response.json();

    if (result.exists) {

    setStatusModal({
      open: true,
      title: "Already Submitted",
      message:
        "Our records show that you have already submitted your application.",
    });
    setSubmitting(false); 
    setTimeout(() => {
      signOut({ callbackUrl: "/" });
    }, 5000);

    return;
    }

    const body = new URLSearchParams();

    body.append(FORM_ENTRIES.email, email);
    body.append(FORM_ENTRIES.fullName, values.fullName.trim());
    body.append(
      FORM_ENTRIES.rollNumber,
      values.rollNumber.trim().toUpperCase()
    );
    body.append(FORM_ENTRIES.gender, values.gender);
    body.append(FORM_ENTRIES.yearOfStudy, values.yearOfStudy);
    body.append(FORM_ENTRIES.mobileNumber, values.mobileNumber.trim());
    body.append(FORM_ENTRIES.whyJoin, values.whyJoin.trim());
    body.append(FORM_ENTRIES.commitments, values.commitments.trim());
    body.append(FORM_ENTRIES.contributions, values.contributions.trim());

    await fetch(GOOGLE_FORM_ACTION_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    setStatusModal({
  open: true,
  title: "Application Submitted",
  message:
    "Thank you for applying. Your application has been recorded successfully.",
});

setTimeout(() => {
  signOut({ callbackUrl: "/" });
}, 5000);

  } catch (err) {
    setSubmitError(true);
  } finally {
    setSubmitting(false);
  }
}

  return (
    <div className="min-h-screen px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex items-center justify-between mb-6 text-sm">
          <p className="text-slate-450">
            Signed in as <span className="font-medium text-navy-800">{email}</span>
          </p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="font-medium text-navy-700 underline underline-offset-2 hover:text-navy-900 transition-colors"
          >
            Sign out
          </button>
        </div>
        {!statusModal.open && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-cream-50 rounded-2xl shadow-card border border-navy-900/5 overflow-hidden animate-slide-up"
        >
          <div className="px-6 sm:px-10 pt-8 sm:pt-10 pb-7 border-b border-navy-900/10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-amber-500 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Application Form
            </span>
            <div className="mt-4 flex items-center gap-3">
          <img src="/logo.jpeg" alt="Student Gymkhana logo" className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover" />
          <span className="text-lg sm:text-xl font-semibold tracking-[0.1em] text-navy-700 uppercase">
            Student Gymkhana
          </span>
        </div>
            <h1 className="mt-4 font-serif text-[30px] sm:text-[36px] leading-[1.1] font-semibold text-navy-900">
              Hostel Committee <span className="italic text-navy-600">Applications</span>
            </h1>
            <div className="mt-3 text-[15px] text-slate-450 leading-relaxed space-y-4">
  <p>
    <strong>Student Gymkhana</strong> operates through several extended
    committees under each secretariat, with the{" "}
    <strong>Hostel Committee</strong> being one of the most prominent and
    impactful. We encourage students to actively contribute towards creating a
    better, more inclusive, and well-managed hostel community.
  </p>

  <div>
    <p className="font-semibold text-navy-800 mb-2">
      As a Hostel Committee member, you will:
    </p>

    <ul className="list-disc list-inside space-y-1">
      <li>Represent the interests and concerns of hostel students.</li>
      <li>
        Coordinate with the Hostel Office and wardens to address student issues.
      </li>
      <li>
        Assist in maintaining discipline, cleanliness, and a positive hostel
        environment.
      </li>
      <li>
        Organize and support hostel activities, awareness drives, and community
        initiatives.
      </li>
      <li>
        Gather feedback from students and communicate it effectively to the
        administration.
      </li>
      <li>
        Help resolve day-to-day hostel concerns through constructive discussion
        and teamwork.
      </li>
      <li>
        Promote a safe, respectful, and collaborative living environment for
        all students.
      </li>
      <li>
        Work closely with the Student Gymkhana to improve hostel facilities and
        student welfare.
      </li>
    </ul>
  </div>

  <p>
    Fill out the form below to apply. All fields marked with{" "}
    <span className="text-red-500">*</span> are required. Your verified email (
    <span className="font-medium text-navy-800">{email}</span>) will be
    recorded with your response.
  </p>
</div>
          </div>

          <div className="px-6 sm:px-10 py-8 space-y-7">
            <TextField
              label="Full Name"
              name="fullName"
              required
              placeholder="Your full name"
              value={values.fullName}
              error={touched.fullName ? errors.fullName : undefined}
              onChange={(v) => update("fullName", v)}
              onBlur={() => markTouched("fullName")}
            />

            <TextField
              label="Roll Number"
              name="rollNumber"
              required
              placeholder="S20240010222"
              hint="Format: S202XXXXXXXX (e.g. S20240010222)"
              value={values.rollNumber}
              error={touched.rollNumber ? errors.rollNumber : undefined}
              onChange={(v) => update("rollNumber", v.toUpperCase())}
              onBlur={() => markTouched("rollNumber")}
            />

            <fieldset data-field="gender">
              <legend className="text-[15px] font-medium text-navy-900">
                Gender <span className="text-red-500">*</span>
              </legend>
              <div className="mt-3 flex gap-6">
                {(["Male", "Female"] as const).map((option) => (
                  <RadioOption
                    key={option}
                    name="gender"
                    label={option}
                    checked={values.gender === option}
                    onChange={() => update("gender", option)}
                    onBlur={() => markTouched("gender")}
                  />
                ))}
              </div>
              <FieldError message={touched.gender ? errors.gender : undefined} />
            </fieldset>

            <fieldset data-field="yearOfStudy">
              <legend className="text-[15px] font-medium text-navy-900">
                Year of Study <span className="text-red-500">*</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-6">
                {(["UG2", "UG3", "UG4"] as const).map((option) => (
                  <RadioOption
                    key={option}
                    name="yearOfStudy"
                    label={option}
                    checked={values.yearOfStudy === option}
                    onChange={() => update("yearOfStudy", option)}
                    onBlur={() => markTouched("yearOfStudy")}
                  />
                ))}
              </div>
              <FieldError message={touched.yearOfStudy ? errors.yearOfStudy : undefined} />
            </fieldset>

            <TextField
              label="Mobile Number"
              name="mobileNumber"
              required
              placeholder="9876543210"
              hint="10-digit Indian mobile number"
              value={values.mobileNumber}
              error={touched.mobileNumber ? errors.mobileNumber : undefined}
              onChange={(v) => update("mobileNumber", v.replace(/[^\d]/g, "").slice(0, 10))}
              onBlur={() => markTouched("mobileNumber")}
              inputMode="numeric"
            />

            <TextAreaField
              label="Why do you want to join the Hostel Committee?"
              name="whyJoin"
              required
              value={values.whyJoin}
              error={touched.whyJoin ? errors.whyJoin : undefined}
              onChange={(v) => update("whyJoin", v)}
              onBlur={() => markTouched("whyJoin")}
            />

            <TextAreaField
              label="What are your commitments if you join the committee?"
              name="commitments"
              required
              value={values.commitments}
              error={touched.commitments ? errors.commitments : undefined}
              onChange={(v) => update("commitments", v)}
              onBlur={() => markTouched("commitments")}
            />

            <TextAreaField
              label="What are your previous experiences of contribution to the student community of our institute?"
              name="contributions"
              required
              value={values.contributions}
              error={touched.contributions ? errors.contributions : undefined}
              onChange={(v) => update("contributions", v)}
              onBlur={() => markTouched("contributions")}
            />
          </div>

          <div className="px-6 sm:px-10 pb-9">
            {submitError && (
              <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                Something went wrong sending your application. Please check your connection
                and try again.
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="focus-ring w-full rounded-full bg-navy-800 hover:bg-navy-900 transition-colors
                         py-3.5 text-[15px] font-semibold text-white disabled:opacity-60 disabled:cursor-wait"
            >
              {submitting ? "Submitting…" : "Submit Application"}
            </button>
          </div>
        </form>
        )}
      </div>
      <StatusModal
  open={statusModal.open}
  title={statusModal.title}
  message={statusModal.message}
/>
    </div>
  );
}

function TextField({
  label,
  name,
  required,
  placeholder,
  hint,
  value,
  error,
  onChange,
  onBlur,
  inputMode,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  inputMode?: "numeric" | "text";
}) {
  return (
    <div data-field={name}>
      <label htmlFor={name} className="block text-[15px] font-medium text-navy-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        inputMode={inputMode}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
        className={`focus-ring mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-[15px] text-navy-900
                    placeholder:text-navy-900/30 transition-colors
                    ${error ? "border-red-300" : "border-navy-900/15 focus:border-navy-700/40"}`}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-slate-450">
          {hint}
        </p>
      )}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function TextAreaField({
  label,
  name,
  required,
  value,
  error,
  onChange,
  onBlur,
}: {
  label: string;
  name: string;
  required?: boolean;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  return (
    <div data-field={name}>
      <label htmlFor={name} className="block text-[15px] font-medium text-navy-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`focus-ring mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-[15px] text-navy-900
                    placeholder:text-navy-900/30 transition-colors resize-y
                    ${error ? "border-red-300" : "border-navy-900/15 focus:border-navy-700/40"}`}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function RadioOption({
  name,
  label,
  checked,
  onChange,
  onBlur,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  onBlur: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 text-[15px] text-navy-800 cursor-pointer select-none">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        onBlur={onBlur}
        className="h-4 w-4 border-navy-700/30 text-navy-700 focus-ring accent-navy-700"
      />
      {label}
    </label>
  );
}

function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}
