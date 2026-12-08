import type { Metadata } from "next";
import Link from "next/link";
import { competition } from "@/content/competition";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What the EIC Innovation Challenge collects, why, who can see it and how long it is kept.",
};

/** Officers: keep these in step with how the club actually runs the competition. */
const LAST_UPDATED = "December 7, 2026";
const RETENTION_DAYS = 90;

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        This site is run by the {competition.club} ({competition.clubShort}), a student club at {competition.school}, to
        hold the {competition.name}. It is a student-run club website, not an official district system. Questions about
        this policy can go to any EIC officer or the club’s faculty sponsor.
      </p>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        <p>Only what’s needed to run the competition. When you submit an entry, we collect:</p>
        <ul>
          <li>Your name, grade and school email address, and your partner’s name and grade (and email, if you add it)</li>
          <li>Your project details: name, description, problem, solution, audience and category</li>
          <li>Your mockup or prototype and presentation video, as uploaded files or links</li>
          <li>Your AI-use disclosure, your agreement to the rules, and whether you allow EIC to display your project</li>
          <li>The time you submitted</li>
        </ul>
        <p>
          To stop spam and duplicate entries, the site also keeps a scrambled, one-way code made from your internet
          address. It can’t be turned back into the address.
        </p>
        <p>Browsing the site without submitting doesn’t require any personal information.</p>
      </>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul>
        <li>To check that entries meet the eligibility rules</li>
        <li>To judge entries with the official rubric and choose a winner</li>
        <li>To contact you about your entry or the prize</li>
      </ul>
    ),
  },
  {
    title: "Who can see it",
    body: (
      <>
        <p>
          Entries are private. Only EIC officers signed in to the officer dashboard can see them. Entries, scores and
          rankings are never shown on the public site.
        </p>
        <p>
          Your project is displayed publicly only if you gave permission when you submitted, and EIC will still check
          with you first. Your idea stays yours. With the winner’s agreement, EIC announces the winner’s name and
          project title through official club channels.
        </p>
      </>
    ),
  },
  {
    title: "What we never do",
    body: (
      <ul>
        <li>We don’t sell, rent or trade your information.</li>
        <li>We don’t use advertising, analytics or tracking tools.</li>
        <li>We don’t send your information or projects to AI services.</li>
      </ul>
    ),
  },
  {
    title: "Where it’s stored and how it’s protected",
    body: (
      <>
        <p>
          The site is hosted by Vercel. Entries, files and officer logins are stored with Supabase, in a data center in
          the United States. These companies store the data for us; they don’t use it for their own purposes.
        </p>
        <p>
          Everything travels over an encrypted connection. Files are kept in private storage, and officers open them
          through links that expire after a few minutes. Officer accounts need a password, and actions in the
          dashboard are logged.
        </p>
      </>
    ),
  },
  {
    title: "Cookies and your browser",
    body: (
      <>
        <p>The site uses only the cookies it needs to work, never for tracking:</p>
        <ul>
          <li>A short-lived cookie that remembers your verified school email while you finish the form (up to 2 hours)</li>
          <li>A sign-in cookie for officers</li>
        </ul>
        <p>
          While you fill in the form, your answers are kept in your browser tab so they aren’t lost between steps;
          they’re cleared when you submit or close the tab. If you turn on “Reduce visual effects”, that choice is
          saved in your browser.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        Entries and uploaded files are kept only while the competition runs. EIC deletes them within {RETENTION_DAYS} days
        after the winner is announced. Projects you gave display permission for may be kept longer for that purpose,
        and you can withdraw that permission at any time.
      </p>
    ),
  },
  {
    title: "Your choices",
    body: (
      <p>
        You can ask to see your entry, correct it, or have it withdrawn and deleted at any time. Contact an EIC officer
        and include your reference number (for example EIC-7KQ4MZ). Withdrawing removes your entry from judging.
      </p>
    ),
  },
  {
    title: "Students",
    body: (
      <p>
        The challenge is for {competition.school} students. It isn’t meant for children under 13, and we don’t knowingly
        collect information from them.
      </p>
    ),
  },
  {
    title: "Changes",
    body: <p>If this policy changes, the new version will be posted here with a new date.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <main className="grain pt-36 pb-28 md:pt-44 md:pb-36">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <h1 className="t-display !text-[clamp(3rem,7vw,6rem)]">Privacy policy</h1>
          <p className="mt-6 t-small text-stone">Last updated {LAST_UPDATED}</p>
          <p className="mt-6 max-w-[34ch] text-stone">
            The short version: we collect only what’s needed to run the competition, only EIC officers can see it, we
            never sell it or use it for ads, and we delete it after the competition.
          </p>
        </header>
        <div className="lg:col-span-7 lg:col-start-6">
          {sections.map((s) => (
            <section key={s.title} className="border-t border-rule py-8 first:border-ink">
              <h2 className="t-h3">{s.title}</h2>
              <div className="mt-4 space-y-4 text-stone measure [&_li]:mt-2 [&_li]:pl-5 [&_li]:relative [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:h-px [&_li]:before:w-2.5 [&_li]:before:bg-forest">
                {s.body}
              </div>
            </section>
          ))}
          <p className="mt-6 t-small text-stone">
            See also the{" "}
            <Link href="/guidelines#rules" className="underline underline-offset-4 hover:text-forest">
              official competition rules
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
