export const siteConfig = {
  name: 'Vishva Niketan',
  tagline: 'International Peace & Meditation Centre',
  description:
    'A place for all nations to pursue the ideal of inner and outer peace — awakening people to their inner spirituality to create constructive change in the world.',
  phone: '+94 112 655 653',
  phoneAlt: '+94 777 655 396',
  email: 'ashinik.23@cse.mrt.ac.lk',
  address: '72/30, Rawatawatte Road, Moratuwa, Sri Lanka, 10400',
  facebook: 'https://www.facebook.com/vishvaniketanpeacecentre/',
  languages: [
    { code: 'en', label: 'English' },
    { code: 'si', label: 'සිංහල' },
    { code: 'ta', label: 'தமிழ்' },
  ],
}

export const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'About Us',
    path: '/about',
    children: [
      { label: 'Founder Dr A T Ariyaratne', path: '/about/founder' },
      { label: 'History & Legacy', path: '/about/history' },
      { label: 'Charitable Trust', path: '/about/trust' },
      { label: 'People', path: '/about/people' },
    ],
  },
  { label: 'Programmes', path: '/programmes' },
  { label: 'Accommodation & Facilities', path: '/centre' },
  { label: 'Resources', path: '/resources' },
]

export const programmes = [
  {
    title: 'Meditation Retreats',
    description:
      'Immersive retreats in a serene natural setting to deepen mindfulness practice and inner peace.',
    icon: 'lotus',
  },
  {
    title: 'Mindfulness for Kids',
    description:
      'A gentle meditation programme designed for young children to cultivate awareness and compassion.',
    icon: 'heart',
  },
  {
    title: 'Programmes for School Children',
    description:
      'Values-based programmes for ages 11–18, helping youth make thoughtful life choices.',
    icon: 'book',
  },
  {
    title: 'Youth Programmes',
    description:
      'Support for youth aged 18–35 who have left school and seek direction, purpose, and employment.',
    icon: 'users',
  },
  {
    title: 'Mind-Body Healing',
    description:
      'Holistic healing programmes integrating meditation, wellness practices, and spiritual care.',
    icon: 'leaf',
  },
  {
    title: 'Healthcare Provider Programmes',
    description:
      'Specialised programmes offering healthcare professionals tools for compassion and resilience.',
    icon: 'stethoscope',
  },
  {
    title: 'Corporate Mindfulness',
    description:
      'Spiritual resources for responsible corporate management and mindful leadership.',
    icon: 'building',
  },
  {
    title: 'Buddhist Dhamma Sermons',
    description:
      'Teaching and practicing the universal teachings of the Buddha in a spirit of loving kindness.',
    icon: 'sun',
  },
  {
    title: 'Counselling & Meditation for Prisoners',
    description:
      'Rehabilitation programmes offering meditation and counselling to incarcerated individuals.',
    icon: 'handshake',
  },
  {
    title: 'Healthcare for Pregnant Mothers',
    description:
      'Health education, nutrition programmes, and meditation to support holistic motherhood.',
    icon: 'baby',
  },
  {
    title: 'Teenage Mothers Counselling',
    description:
      'Counselling and support for teenage mothers between ages 11–18 who are victims of abuse.',
    icon: 'shield',
  },
]

export const pillars = [
  {
    title: 'Healing the Mind',
    description:
      'Through meditation and mindfulness, individuals discover inner peace and clarity to navigate life with composure.',
  },
  {
    title: 'Healing the Society',
    description:
      'Programmes that bridge communities, foster reconciliation, and promote inter-faith understanding across Sri Lanka.',
  },
  {
    title: 'Healing the Environment',
    description:
      'A holistic approach that connects spiritual awakening with care for the natural world around us.',
  },
]

export const timeline = [
  {
    year: '1968',
    title: 'Gandhi Commemoration Proposal',
    description:
      'President William Gopallawa received a proposal to commemorate the great work of Mahatma Gandhi in Sri Lanka.',
  },
  {
    year: '1999',
    title: 'Centre Inaugurated',
    description:
      'Vishva Niketan International Peace Centre was inaugurated, dedicated to spiritual pursuits and social development.',
  },
  {
    year: 'Present',
    title: 'International Peace Hub',
    description:
      'Today Vishva Niketan serves as Sarvodaya\'s spiritual hub — an International Centre for Peace and Mindfulness welcoming all.',
  },
]

export const people = [
  {
    name: 'Dr A T Ariyaratne',
    role: 'Founder',
    description:
      'Visionary founder of the Sarvodaya Shramadana Movement and Vishva Niketan, recognised internationally for contributions to peace and development.',
  },
  {
    name: 'Centre Leadership',
    role: 'Management Team',
    description:
      'A dedicated team of spiritual guides and programme coordinators who sustain the centre\'s mission of peace and mindfulness.',
  },
  {
    name: 'Volunteers & Guides',
    role: 'Community',
    description:
      'Compassionate volunteers and meditation guides who welcome visitors and facilitate transformative programmes.',
  },
]
