export type Slot = {
  time: string
  title: string
  speaker?: string
  note?: string
  kind?: 'session' | 'break' | 'panel'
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
  agenda: Slot[]
}

const open = { title: 'Session slot open', note: 'Call for speakers opening soon' }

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
    links: {},
    venue: {
      name: 'The Building Centre',
      address: ['26 Store St', 'London WC1E 7BT', 'United Kingdom'],
      directions: 'https://www.google.com/maps/search/?api=1&query=The+Building+Centre,+26+Store+St,+London+WC1E+7BT',
      capacity: '100 seats',
      transit: 'Goodge Street station, 3 min walk',
      parking: 'Public transport recommended',
    },
    agenda: [
      { time: '08:30', title: 'Doors open & breakfast', kind: 'break' },
      { time: '09:00', title: 'Welcome & opening session' },
      { time: '10:00', ...open },
      { time: '11:00', ...open },
      { time: '12:00', title: 'Lunch', kind: 'break' },
      { time: '13:00', ...open },
      { time: '14:00', ...open },
      { time: '15:00', title: 'Coffee break', kind: 'break' },
      { time: '15:30', ...open },
      { time: '16:30', title: 'Closing panel', note: 'Not recorded. Bring your questions.', kind: 'panel' },
    ],
  },
]

export const nextEvent = events.find((e) => e.status === 'upcoming')
export const findEvent = (slug: string) => events.find((e) => e.slug === slug)



