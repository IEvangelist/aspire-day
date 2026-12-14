import { useEffect, type ReactNode } from 'react'

const ladder = [
  {
    title: '1. Correction',
    impact: 'Use of inappropriate language or other behavior deemed unprofessional or unwelcome in the community.',
    consequence:
      'A private, written warning from community leaders, providing clarity around the nature of the violation and an explanation of why the behavior was inappropriate. A public apology may be requested.',
  },
  {
    title: '2. Warning',
    impact: 'A violation through a single incident or series of actions.',
    consequence:
      'A warning with consequences for continued behavior. No interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, for a specified period of time. This includes avoiding interactions in community spaces as well as external channels like social media. Violating these terms may lead to a temporary or permanent ban.',
  },
  {
    title: '3. Temporary ban',
    impact: 'A serious violation of community standards, including sustained inappropriate behavior.',
    consequence:
      'A temporary ban from any sort of interaction or public communication with the community for a specified period of time. No public or private interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, is allowed during this period. Violating these terms may lead to a permanent ban.',
  },
  {
    title: '4. Permanent ban',
    impact:
      'Demonstrating a pattern of violation of community standards, including sustained inappropriate behavior, harassment of an individual, or aggression toward or disparagement of classes of individuals.',
    consequence: 'A permanent ban from any sort of public interaction within the community.',
  },
]

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-display mt-14 text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">{children}</h2>
}

const ext = 'text-accent underline underline-offset-4 hover:text-fg'

export function CodeOfConduct() {
  useEffect(() => {
    const previous = document.title
    document.title = 'Code of conduct | Aspire Day'
    return () => void (document.title = previous)
  }, [])
  return (
    <article className="mx-auto max-w-3xl px-5 pt-32 pb-8 text-lg leading-relaxed text-fg/80">
      <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight text-fg uppercase sm:text-6xl">
        Code of conduct
      </h1>

      <H2>Our pledge</H2>
      <p className="mt-4">
        We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone,
        regardless of age, body size, visible or invisible disability, ethnicity, sex characteristics, gender identity and expression, level
        of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and
        orientation.
      </p>
      <p className="mt-4">
        We pledge to act and interact in ways that contribute to an open, welcoming, diverse, inclusive, and healthy community.
      </p>

      <H2>Our standards</H2>
      <p className="mt-4">Examples of behavior that contributes to a positive environment for our community include:</p>
      <ul className="mt-4 grid list-disc gap-2 pl-6">
        <li>Demonstrating empathy and kindness toward other people</li>
        <li>Being respectful of differing opinions, viewpoints, and experiences</li>
        <li>Giving and gracefully accepting constructive feedback</li>
        <li>Accepting responsibility and apologizing to those affected by our mistakes, and learning from the experience</li>
        <li>Focusing on what is best not just for us as individuals, but for the overall community</li>
      </ul>
      <p className="mt-6">Examples of unacceptable behavior include:</p>
      <ul className="mt-4 grid list-disc gap-2 pl-6">
        <li>The use of sexualized language or imagery, and sexual attention or advances of any kind</li>
        <li>Trolling, insulting or derogatory comments, and personal or political attacks</li>
        <li>Public or private harassment</li>
        <li>Publishing others' private information, such as a physical or email address, without their explicit permission</li>
        <li>Other conduct which could reasonably be considered inappropriate in a professional setting</li>
      </ul>
      <p className="mt-6">
        Recruiters are welcome to attend Aspire Day, but please be aware that we will be monitoring the event for any unsolicited recruitment
        activity and reserve the right to request they leave. Recruiters are expected to make meaningful connections with other attendees,
        contribute to the community during the event, and follow up afterwards.
      </p>

      <H2>Enforcement responsibilities</H2>
      <p className="mt-4">
        Community leaders are responsible for clarifying and enforcing our standards of acceptable behavior and will take appropriate and fair
        corrective action in response to any behavior that they deem inappropriate, threatening, offensive, or harmful.
      </p>
      <p className="mt-4">
        Community leaders have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other
        contributions that are not aligned to this Code of Conduct, and will communicate reasons for moderation decisions when appropriate.
      </p>

      <H2>Scope</H2>
      <p className="mt-4">
        This Code of Conduct applies within all community spaces, and also applies when an individual is officially representing the
        community in public spaces. Examples of representing our community include using an official email address, posting via an official
        social media account, or acting as an appointed representative at an online or offline event.
      </p>

      <H2>Enforcement</H2>
      <p className="mt-4">
        Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the community leaders responsible for
        enforcement. {/* TODO: add Aspire Day organizer contact details before launch. */}
        <strong className="text-fg">Organizer contact details will be published here before the event.</strong> At the start of the event,
        the organizing team will be introduced to attendees. You can approach any of the team members if you feel uncomfortable or if you
        experience any issues.
      </p>
      <p className="mt-4">
        All complaints will be reviewed and investigated promptly and fairly. If required, a member of the organizing team will escort you
        from the venue, ensure that you have a safe ride home, and contact the police.
      </p>
      <p className="mt-4">All community leaders are obligated to respect the privacy and security of the reporter of any incident.</p>

      <H2>Enforcement guidelines</H2>
      <div className="mt-6 grid gap-4">
        {ladder.map((step) => (
          <section key={step.title} className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-6">
            <h3 className="text-xl font-semibold text-fg">{step.title}</h3>
            <p className="mt-3">
              <strong className="text-fg">Community impact:</strong> {step.impact}
            </p>
            <p className="mt-2">
              <strong className="text-fg">Consequence:</strong> {step.consequence}
            </p>
          </section>
        ))}
      </div>

      <H2>Attribution</H2>
      <p className="mt-4">
        This Code of Conduct is adapted from the{' '}
        <a className={ext} href="https://mauiday.net/code-of-conduct/">
          MAUI Day Code of Conduct
        </a>
        , which is adapted from the{' '}
        <a className={ext} href="https://www.contributor-covenant.org">
          Contributor Covenant
        </a>
        , version 2.0, available at{' '}
        <a className={ext} href="https://www.contributor-covenant.org/version/2/0/code_of_conduct.html">
          contributor-covenant.org/version/2/0/code_of_conduct
        </a>
        , licensed under{' '}
        <a className={ext} href="https://creativecommons.org/licenses/by/4.0/">
          CC BY 4.0
        </a>
        .
      </p>
      <p className="mt-4">
        Community Impact Guidelines were inspired by{' '}
        <a className={ext} href="https://github.com/mozilla/diversity">
          Mozilla's code of conduct enforcement ladder
        </a>
        . For answers to common questions about this code of conduct, see the{' '}
        <a className={ext} href="https://www.contributor-covenant.org/faq">
          FAQ
        </a>
        .
      </p>
    </article>
  )
}


