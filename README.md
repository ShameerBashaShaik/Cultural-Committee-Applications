# Hostel Committee Applications

A verified-access application form: sign in with a `@iiits.in` Google account →
accept Terms & Conditions in a popup → fill out a validated form → submission
lands directly in your Google Form's **Responses**.

Built with Next.js 14 (App Router), NextAuth, and Tailwind CSS. Deploys to
Vercel with zero config once the environment variables below are set.

---

## 1. Run it locally

```bash
npm install
cp .env.local.example .env.local   # then fill in the values (see steps below)
npm run dev
```

Visit `http://localhost:3000`.

---

## 2. Set up Google Sign-In (OAuth)

1. Go to the [Google Cloud Console](https://console.cloud.google.com/) →
   create a project (or pick an existing one for your institute).
2. **APIs & Services → OAuth consent screen** → set up as "Internal" if your
   Google Workspace allows it (restricts sign-in to your organization at the
   Google level too), otherwise "External" is fine since we also enforce the
   domain check in code.
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID**
   → Application type: **Web application**.
4. Add these **Authorized redirect URIs**:
   - `http://localhost:3000/api/auth/callback/google` (for local dev)
   - `https://YOUR-VERCEL-DOMAIN.vercel.app/api/auth/callback/google` (for production — add this after your first deploy, once you know the URL)
5. Copy the **Client ID** and **Client Secret** into `.env.local`:
   ```
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   ```
6. Generate a `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

The domain restriction itself (`@iiits.in` only) is enforced in
`app/api/auth/[...nextauth]/route.ts`, in the `signIn` callback — this runs
server-side and can't be bypassed by picking a different Google account in
the account chooser.

---

## 3. Connect your Google Form (so responses land in the same sheet)

Your form: `https://docs.google.com/forms/d/e/1FAIpQLScdtvc5jnOBi_wBrDZ8MlGaENdH7bIcH350_AWpKFaUPQL8jQ/viewform`

Open `lib/formConfig.ts` — you'll see `FORM_ENTRIES` with placeholder values
like `entry.111111111`. You need to replace these with your form's **real**
field IDs. Google doesn't expose these in a friendly way, but there's an
easy, no-code way to get them:

1. Open your Google Form (edit mode) → click the **⋮ (more)** menu on the
   top right → **Get pre-filled link**.
2. Fill in a distinct placeholder value in *every* field so you can spot them
   easily, e.g. type `FULLNAME_MARKER` into the Full Name box, `ROLLNO_MARKER`
   into Roll Number, select `Male` for gender, `UG2` for year, etc.
3. Click **Get link** → **Copy link**, then paste it somewhere you can read
   it (Notes app, a text file).
4. The copied URL will look like:
   ```
   https://docs.google.com/forms/d/e/1FAIpQLS.../viewform?usp=pp_url&entry.111111111=FULLNAME_MARKER&entry.222222222=ROLLNO_MARKER&entry.333333333=Male&entry.444444444=UG2&entry.555555555=...
   ```
5. Match each `entry.XXXXXXXXX=` to the marker value you typed, and copy the
   corresponding entry ID into `lib/formConfig.ts`:

   ```ts
   export const FORM_ENTRIES = {
     fullName: "entry.111111111",     // matches FULLNAME_MARKER
     rollNumber: "entry.222222222",   // matches ROLLNO_MARKER
     gender: "entry.333333333",
     yearOfStudy: "entry.444444444",
     mobileNumber: "entry.555555555",
     whyJoin: "entry.666666666",
     commitments: "entry.777777777",
     contributions: "entry.888888888",
   };
   ```

6. Double-check `GOOGLE_FORM_ACTION_URL` in the same file — it should be your
   form ID followed by `/formResponse` (already set correctly for the form
   you shared).

**About the "Email" question on your form:** since your form is set to
collect the respondent's verified email automatically (tied to their Google
sign-in on the form itself), that field is populated by Google based on the
browser's active Google session — not by something we can pass as a normal
`entry.` value. Because users sign in to Google on your site right before
submitting, the same Google session is typically active in their browser, so
it's still recorded. If you find email isn't being captured on some
submissions, the simplest fix is to add a *plain, regular* "Email" question
to the form (not the auto-collected kind) and wire its `entry.ID` the same
way as the other fields — then you're not relying on session state at all.

---

## 4. Deploy to Vercel

1. Push this project to a GitHub repo.
2. In [Vercel](https://vercel.com/new), import the repo (framework preset:
   Next.js — auto-detected, no config needed).
3. Add environment variables under **Project Settings → Environment
   Variables**:
   ```
   GOOGLE_CLIENT_ID
   GOOGLE_CLIENT_SECRET
   NEXTAUTH_SECRET
   NEXTAUTH_URL       = https://your-project.vercel.app
   ALLOWED_EMAIL_DOMAIN = iiits.in
   ```
4. Deploy. Then go back to Google Cloud Console and add
   `https://your-project.vercel.app/api/auth/callback/google` to the
   OAuth client's authorized redirect URIs (step 4 in section 2).
5. Re-deploy (or just wait — redirect URI changes take effect immediately,
   no redeploy needed).

---

## Project structure

```
app/
  api/auth/[...nextauth]/route.ts   # Google OAuth + @iiits.in domain enforcement
  layout.tsx                         # fonts, global providers
  page.tsx                           # sign-in -> terms modal -> form -> success flow
  globals.css
components/
  SignInCard.tsx                     # "Sign in with Google" screen
  TermsModal.tsx                     # popup Terms & Conditions dialog
  ApplicationForm.tsx                # the validated form
  SuccessScreen.tsx                  # post-submit confirmation
lib/
  formConfig.ts                      # Google Form entry IDs + validation regexes
```

## Validation rules implemented

- **Roll Number**: must match `S202XXXXXXXX` (e.g. `S20240010222`) — enforced
  via `ROLL_NUMBER_REGEX` in `lib/formConfig.ts`.
- **Mobile Number**: 10 digits, starting 6–9 (standard Indian mobile format).
- **Full Name**: required, minimum 3 characters.
- **Description questions**: required, minimum 20 characters each.
- **Gender / Year of Study**: required single-select.

All validation is enforced both inline (on blur) and again on submit, with
errors surfaced next to each field and the page auto-scrolling to the first
error.

## Notes on the design

Styling follows the classic navy/cream aesthetic from your reference
screenshots — serif display headings, a warm cream background, navy CTA
buttons, and an amber accent — refined with consistent spacing, a true
popup-style (not full-screen) Terms modal with fade/scale-in animation, and
mobile-first responsive layout throughout. Reduced-motion preferences are
respected automatically.
