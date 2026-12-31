import heroGate from '../assets/hero_gate.png'
import zenStone from '../assets/zen_stone.png'
import gardenPathway from '../assets/garden_pathway.png'
import sanctuaryAerial from '../assets/sanctuary_aerial.png'
import mirrorWallBg from '../assets/mirror_wall_bg.png'

export interface SiteMediaSlotDefinition {
  slot_key: string
  label: string
  page: string
  alt_text: string
  fallbackUrl: string | null
}

export const SITE_MEDIA_SLOTS: readonly SiteMediaSlotDefinition[] = [
  // Home
  {
    slot_key: 'home_hero',
    label: 'Home Hero Background',
    page: 'Home',
    alt_text: 'Vishva Niketan Entrance Gate',
    fallbackUrl: heroGate,
  },
  {
    slot_key: 'home_prog_1',
    label: 'Featured Programme 1',
    page: 'Home',
    alt_text: 'Meditation Retreats',
    fallbackUrl: zenStone,
  },
  {
    slot_key: 'home_prog_2',
    label: 'Featured Programme 2',
    page: 'Home',
    alt_text: 'Mindfulness & Peace Education',
    fallbackUrl: gardenPathway,
  },
  {
    slot_key: 'home_sanctuary',
    label: 'Sanctuary Overview Image',
    page: 'Home',
    alt_text: 'Vishva Niketan Sanctuary',
    fallbackUrl: sanctuaryAerial,
  },
  {
    slot_key: 'home_mirror_wall',
    label: 'Mirror Wall Background',
    page: 'Home',
    alt_text: 'Mirror Wall Reflections',
    fallbackUrl: mirrorWallBg,
  },

  // Founder
  {
    slot_key: 'founder_portrait',
    label: 'Dr. A. T. Ariyaratne Portrait',
    page: 'Founder',
    alt_text: 'Dr A T Ariyaratne',
    fallbackUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
  },

  // About
  {
    slot_key: 'about_hero',
    label: 'About Us Hero Banner',
    page: 'About',
    alt_text: 'About Vishva Niketan',
    fallbackUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80',
  },
  {
    slot_key: 'about_founder_card',
    label: 'Founder Card Image',
    page: 'About',
    alt_text: 'Founder Dr A T Ariyaratne',
    fallbackUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  },
  {
    slot_key: 'about_history_card',
    label: 'History & Legacy Card Image',
    page: 'About',
    alt_text: 'History & Legacy',
    fallbackUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  },
  {
    slot_key: 'about_trust_card',
    label: 'Charitable Trust Card Image',
    page: 'About',
    alt_text: 'Charitable Trust',
    fallbackUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80',
  },
  {
    slot_key: 'about_people_card',
    label: 'People Card Image',
    page: 'About',
    alt_text: 'People',
    fallbackUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
  },

  // People
  {
    slot_key: 'people_founder',
    label: 'Dr. A. T. Ariyaratne (People Card)',
    page: 'People',
    alt_text: 'Dr A T Ariyaratne',
    fallbackUrl: null,
  },
  {
    slot_key: 'people_leadership',
    label: 'Centre Leadership Photo',
    page: 'People',
    alt_text: 'Centre Leadership',
    fallbackUrl: null,
  },
  {
    slot_key: 'people_volunteers',
    label: 'Volunteers & Guides Photo',
    page: 'People',
    alt_text: 'Volunteers & Guides',
    fallbackUrl: null,
  },
]

export const SITE_MEDIA_FALLBACKS: Record<string, string | null> = Object.fromEntries(
  SITE_MEDIA_SLOTS.map((slot) => [slot.slot_key, slot.fallbackUrl]),
)
