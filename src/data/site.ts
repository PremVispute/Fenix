export const site = {
  name: 'Fenix Learning Services',
  shortName: 'Fenix',
  tagline: 'We ignite the flame to define your future.',
  pillars: ['People', 'Potential', 'Progress'] as const,
  summary:
    'Assessment, career guidance and practical learning for students, professionals and organisations.',
  contact: {
    email: 'fenixlearningservices@gmail.com',
    phone: '+91 99308 78328',
    phoneHref: 'tel:+919930878328',
    whatsappHref: `https://wa.me/919930878328?text=${encodeURIComponent('Hi Fenix, I would like to know more about your services.')}`,
    location: 'Bengaluru, India',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bhatiasumeet1968/', icon: 'linkedin' },
  ],
} as const
