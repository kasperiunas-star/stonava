import type { Dictionary } from './lt';

const en: Dictionary = {
  meta: {
    title: 'STONAVA — construction, renovation and finishing works',
    description:
      'STONAVA carries out construction, renovation and finishing works in apartments, private houses and commercial premises — from small refurbishments to larger projects.',
    ogAlt: 'STONAVA logo and a modern house in the evening light',
    notFoundTitle: 'Page not found — STONAVA',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    home: 'STONAVA — home',
    scrollDown: 'Scroll down',
    skipIntro: 'Skip animation',
    backToTop: 'Back to top',
  },
  nav: {
    about: 'About',
    services: 'Services',
    work: 'Our work',
    contact: 'Contact',
  },
  hero: {
    titleLead: 'We build. We renovate.',
    titleAccent: 'We create.',
    lead: 'Construction, renovation and finishing works — from small refurbishments to larger projects.',
    cta: "Let's discuss your project",
  },
  about: {
    eyebrow: 'About STONAVA',
    title: 'Construction, renovation and finishing — from one team.',
    body: [
      'STONAVA is a construction, renovation and finishing company. We work on apartments, private houses and commercial premises.',
      'We take on small jobs — a bathroom, a kitchen or new flooring — as well as larger projects. Before we start, we agree clearly on what we will do, what it will cost and when it will be finished.',
    ],
    imageAlt: 'A tradesman laying laminate flooring in a bright room (illustration)',
    audienceTitle: 'Who we work with',
    audience: [
      { icon: 'apartment', label: 'Apartments' },
      { icon: 'construction', label: 'Private houses' },
      { icon: 'commercial', label: 'Commercial premises' },
    ],
  },
  services: {
    eyebrow: 'Services',
    title: 'Three areas of work',
    lead: 'Get in touch about a single job or a whole project — from the foundations to the last skirting board.',
    items: [
      {
        id: 'statyba',
        icon: 'construction',
        title: 'Construction',
        text: 'Construction of private houses and other buildings — masonry, structures, roofing.',
        scope: ['Private house construction', 'Masonry and roof structures', 'Reconstruction and extensions'],
        imageAlt: 'A single-storey masonry house under construction with timber roof rafters (illustration)',
      },
      {
        id: 'remontas',
        icon: 'renovation',
        title: 'Renovation',
        text: 'Renovation of apartments, houses and premises — from a single room to an entire home.',
        scope: ['Apartment and house renovation', 'Bathroom and kitchen refurbishment', 'Partial and full renovation'],
        imageAlt: 'An apartment room under renovation: plasterboard walls, tools and materials (illustration)',
      },
      {
        id: 'apdaila',
        icon: 'finishing',
        title: 'Finishing',
        text: 'Interior and exterior finishing that completes a space and stays neat for years.',
        scope: ['Walls and ceilings', 'Flooring and tiling', 'Facades and clinker cladding'],
        imageAlt: 'A renovated apartment living room with wood finishes and warm light (illustration)',
      },
    ],
  },
  work: {
    eyebrow: 'Up close',
    title: 'From floor tiles to the roof',
    note: 'These are illustrations, not photographs of completed STONAVA work. Photos of real projects will be published soon.',
    illustration: 'Illustration',
    items: [
      { id: 'tiles', title: 'Floor tiling', alt: 'A tradesman laying large floor tiles (illustration)' },
      { id: 'bathroom', title: 'Bathroom', alt: 'A renovated bathroom with a walk-in shower and wood-tone furniture (illustration)' },
      { id: 'clinker', title: 'Clinker cladding', alt: 'A house facade being clad with clinker brick tiles (illustration)' },
      { id: 'kitchen', title: 'Kitchen', alt: 'A charcoal kitchen with a dining table (illustration)' },
      { id: 'roof', title: 'Roofing', alt: 'Roofers laying tiles on a house roof (illustration)' },
      { id: 'facade', title: 'Facade insulation', alt: 'Facade insulation works on a single-storey house with scaffolding (illustration)' },
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'From the first conversation to a finished site',
    steps: [
      { icon: 'message', title: 'Conversation', text: 'Tell us what you are planning. If needed, we arrange a site visit.' },
      { icon: 'estimate', title: 'Estimate', text: 'We prepare the scope of work, an estimate and a provisional timeline.' },
      { icon: 'clipboard-check', title: 'Works', text: 'We work to the agreed plan and keep you informed of progress.' },
      { icon: 'shield-check', title: 'Handover', text: 'We review the completed work together and hand over the site.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's discuss your project",
    lead: "Briefly describe what you are planning — even if it's just an idea. We will get back to you to discuss the next steps.",
    details: {
      phone: 'Phone',
      email: 'Email',
      company: 'Company',
      code: 'Reg. no.',
      vat: 'VAT',
      pending: 'Coming soon',
    },
    form: {
      name: 'Name',
      contact: 'Phone or email',
      service: 'Type of work',
      serviceAny: 'Not sure yet',
      serviceOther: 'Other',
      message: 'About your project',
      messageHint: 'What, where, approximate scope and preferred timing',
      submit: 'Send enquiry',
      submitMail: 'Prepare e-mail',
      mailSubject: 'Enquiry from stonava.lt',
      sending: 'Sending…',
      required: 'Required field',
      privacy: 'We will use the details you provide only to reply to this enquiry.',
      errors: {
        name: 'Please enter your name.',
        contact: 'Please enter a phone number or an email address.',
        message: 'Please write a short message (at least 10 characters).',
        summary: 'Please check the highlighted fields.',
      },
      status: {
        success: 'Thank you! Your enquiry has been sent. We will be in touch shortly.',
        error: 'The enquiry could not be sent. Please try again later.',
        mailto:
          'We opened your e-mail app with a prepared message — just press send. If it did not open, write to info@stonava.lt or give us a call.',
        notConfigured:
          'Enquiry sending is not connected yet, so your message has not been sent or stored anywhere. The form will work once the site is published.',
      },
    },
  },
  footer: {
    tagline: 'Construction, renovation and finishing works.',
    navTitle: 'Navigation',
    companyTitle: 'Company',
    privacyTitle: 'Privacy',
    privacy:
      'This website uses no cookies, analytics or advertising trackers. Data controller: UAB STONAVA. Details you send in an enquiry are used only to reply to it; questions about your data: info@stonava.lt.',
    rights: 'All rights reserved.',
    illustrations: 'Photographs on this site are illustrations, not pictures of completed STONAVA work.',
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to home',
  },
};

export default en;
