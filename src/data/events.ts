export type Slot = {
  time: string
  title: string
  speaker?: string
  note?: string
  kind?: 'session' | 'break' | 'panel'
  /** Speaker ids from the event's speakers list. */
  speakers?: string[]
  /** Talk id, when the slot has its own page. */
  talk?: string
}

export type Talk = {
  id: string
  title: string
  kind: 'Keynote' | 'Session' | 'Panel'
  time: string
  speakers: string[]
  abstract: string[]
}

export type Speaker = {
  id: string
  name: string
  role: string
  title: string
  bio: string
  /** Longer bio for the speaker page, one string per paragraph. */
  about: string[]
  links: { label: string; url: string }[]
  /** Path under public/. */
  avatar: string
  /** Sessionize profile (or best public profile). */
  url: string
}

export type Venue = {
  name: string
  address: string[]
  directions: string
  capacity: string
  transit: string
  parking: string
}

export type EventInfo = {
  slug: string
  city: string
  title: string
  date: string
  dateLabel: string
  shortDate: string
  status: 'upcoming' | 'past'
  /** Paths under public/, e.g. events/london/badge.webp */
  art: { badge: string; backdrop: string; community: string }
  /** UTC start/end and a static .ics under public/. */
  calendar: { start: string; end: string; ics: string }
  colocated?: { name: string; url: string }
  links: {
    tickets?: string
    cfp?: string
    sponsor?: string
  }
  venue: Venue
  /** Call for speakers window, shown next to the Submit a talk button. */
  cfpWindow?: string
  speakers: Speaker[]
  talks: Talk[]
  agenda: Slot[]
}

const open = { title: 'Session slot open', note: 'Call for speakers open until 16 January' }

export const events: EventInfo[] = [
  {
    slug: 'london',
    city: 'London',
    title: 'Aspire Day London',
    date: '2027-01-29T09:00:00Z',
    dateLabel: 'Friday, 29 January 2027',
    shortDate: '29 January 2027',
    status: 'upcoming',
    art: { badge: 'events/london/badge.webp', backdrop: 'events/london/backdrop.webp', community: 'events/london/community.webp' },
    calendar: { start: '2027-01-29T08:30:00Z', end: '2027-01-29T17:30:00Z', ics: 'events/london/aspire-day-london-2027.ics' },
    colocated: { name: 'MAUI Day London', url: 'https://mauiday.net/london/' },
    links: { tickets: 'https://aspire-day-london-2027.eventbrite.com/', cfp: 'https://sessionize.com/aspire-day-london-2027/' },
    cfpWindow: 'Call for speakers runs 18 December 2026 to 16 January 2027.',
    venue: {
      name: 'The Building Centre',
      address: ['26 Store St', 'London WC1E 7BT', 'United Kingdom'],
      directions: 'https://www.google.com/maps/search/?api=1&query=The+Building+Centre,+26+Store+St,+London+WC1E+7BT',
      capacity: '100 seats',
      transit: 'Goodge Street station, 3 min walk',
      parking: 'Public transport recommended',
    },
    speakers: [
      {
        id: 'maddy',
        name: 'Maddy Montaquila',
        role: 'Keynote',
        title: 'Principal PM, Aspire at Microsoft',
        bio: 'Product lead for Aspire. Building dev tools at Microsoft since 2018, she brought .NET MAUI to life and now makes distributed app development suck a whole lot less.',
        avatar: 'events/london/speakers/maddy.jpg',
        about: [
          'Maddy Montaquila is a Principal Product Manager at Microsoft and the product lead for Aspire. She has been building dev tools at Microsoft since 2018; before Aspire, she worked across the .NET stack and brought .NET MAUI to life.',
          'These days she is focused on making modern distributed app development suck a whole lot less. She has presented everywhere from local user groups to major keynotes, and brings great energy and a genuine love for dev tools to every talk.',
        ],
        links: [
          { label: 'Sessionize', url: 'https://sessionize.com/maddy-montaquila' },
          { label: 'GitHub', url: 'https://github.com/maddymontaquila' },
          { label: 'X', url: 'https://x.com/maddymontaquila' },
          { label: 'Bluesky', url: 'https://bsky.app/profile/maddy.fm' },
        ],
        url: 'https://sessionize.com/maddy-montaquila',
      },
      {
        id: 'david',
        name: 'David Pine',
        role: 'Speaker & panel',
        title: 'Senior Software Engineer, Aspire at Microsoft',
        bio: 'Helps build Aspire and improve developer experiences across .NET and the cloud. Writes about C#, Aspire, AI and the web, and author of Learning Blazor.',
        avatar: 'events/london/speakers/david.jpg',
        about: [
          'David Pine is a senior software engineer on the Aspire team at Microsoft, where he helps build Aspire and improve developer experiences across .NET and the cloud.',
          'He writes about C#, Aspire, AI and the web, contributes to open source, and is the author of Learning Blazor from O\'Reilly.',
        ],
        links: [
          { label: 'Sessionize', url: 'https://sessionize.com/davidpine' },
          { label: 'GitHub', url: 'https://github.com/IEvangelist' },
          { label: 'Blog', url: 'https://davidpine.dev/' },
          { label: 'X', url: 'https://x.com/davidpine7' },
          { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dpine/' },
        ],
        url: 'https://sessionize.com/davidpine',
      },
      {
        id: 'ella',
        name: 'Ella Hathaway',
        role: 'Speaker & panel',
        title: 'Software Developer II, Aspire at Microsoft',
        bio: 'Works on making distributed application development simpler and more approachable, and loves helping developers feel confident exploring new technology.',
        avatar: 'events/london/speakers/ella.jpg',
        about: [
          'Ella Hathaway is a Software Developer II on the Aspire team at Microsoft, where she works on making distributed application development simpler and more approachable.',
          'She is passionate about helping developers feel confident exploring new technology and sharing what she learns along the way.',
        ],
        links: [
          { label: 'Speaker profile', url: 'https://swetugg.se/stockholm/2027/speakers/ella-hathaway' },
          { label: 'GitHub', url: 'https://github.com/ellahathaway' },
          { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ella-hathaway' },
        ],
        url: 'https://swetugg.se/stockholm/2027/speakers/ella-hathaway',
      },
    ],
    talks: [
      {
        id: 'keynote',
        title: 'Keynote',
        kind: 'Keynote',
        time: '09:00',
        speakers: ['maddy'],
        abstract: ['Maddy Montaquila, product lead for Aspire, opens Aspire Day London.', 'The session title and details will be announced soon.'],
      },
      {
        id: 'closing-panel',
        title: 'Closing panel',
        kind: 'Panel',
        time: '16:30',
        speakers: ['david', 'ella'],
        abstract: ['The day ends with an open panel with members of the Aspire team and friends.', 'Talks are not recorded, so bring your questions and expect candid answers.'],
      },
    ],
    agenda: [
      { time: '08:30', title: 'Doors open & breakfast', kind: 'break' },
      { time: '09:00', title: 'Keynote', speaker: 'Maddy Montaquila', speakers: ['maddy'], talk: 'keynote' },
      { time: '10:00', ...open },
      { time: '11:00', ...open },
      { time: '12:00', title: 'Lunch', kind: 'break' },
      { time: '13:00', ...open },
      { time: '14:00', ...open },
      { time: '15:00', title: 'Coffee break', kind: 'break' },
      { time: '15:30', ...open },
      { time: '16:30', title: 'Closing panel', speaker: 'David Pine, Ella Hathaway and friends', note: 'Bring your questions.', kind: 'panel', speakers: ['david', 'ella'], talk: 'closing-panel' },
    ],
  },
]

export const nextEvent = events.find((e) => e.status === 'upcoming')
export const findEvent = (slug: string) => events.find((e) => e.slug === slug)
export const speakerPath = (e: EventInfo, id: string) => `/${e.slug}/speakers/${id}`
export const talkPath = (e: EventInfo, id: string) => `/${e.slug}/talks/${id}`




