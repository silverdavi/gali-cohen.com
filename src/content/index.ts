// Multilingual content loader. All copy lives in per-language YAML files
// (en.yaml / he.yaml) - never hardcoded in components. English is the dev
// language for now; flip DEFAULT_LANG to 'he' when the Hebrew copy is real.
import en from './en.yaml';
import he from './he.yaml';
import siteFile from './site.yaml';
import legalFile from './legal.yaml';

export type Lang = 'en' | 'he';

// Language-neutral contact + social links, edited once in the CMS.
export type SocialLink = { label: string; url: string };
export type Site = {
  email: string;
  instagram: string;
  whatsapp: string;
  whatsappGroup?: string;
  socials?: SocialLink[];
};
export const site = siteFile as Site;

// The three static legal pages (accessibility statement, privacy policy,
// terms of use) - Hebrew-only, like site.yaml, edited from the CMS.
export type LegalPage = { title: string; updated: string; body: string };
export type Legal = { accessibility: LegalPage; privacy: LegalPage; terms: LegalPage };
export const legal = legalFile as Legal;

export type Content = {
  meta: { title: string; description: string };
  homepage: {
    services: { enabled: boolean };
    workshops: { enabled: boolean; limit: number };
    about: { enabled: boolean };
    testimonials: { enabled: boolean; limit: number };
    content: { enabled: boolean };
    store: { enabled: boolean };
    contact: { enabled: boolean };
  };
  /** Master switch for sections that are hidden for now. Content files stay. */
  sections: {
    blog: { enabled: boolean };
    podcast: { enabled: boolean };
    videos: { enabled: boolean };
    store: { enabled: boolean };
  };
  nav: {
    practices: string; circles: string; about: string; story: string;
    pricing: string; events: string; shop: string; cta: string; skip: string;
    services: string; women: string; couples: string; faq: string; blog: string; podcast: string;
    words: string; contact: string; menu: string; close: string; home: string;
    lectures: string;
  };
  lecture: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    duration: string;
    audienceLabel: string;
    audience: string;
    cta: string;
    whatsappText: string;
    hero: { src: string; alt: string };
    gallery: { src: string; alt: string; focalX?: number; focalY?: number }[];
  };
  profile: {
    name: string;
    hebrewName: string;
    kicker: string;
    role: string;
    lead: string;
  };
  hero: {
    tagline: string;
    audienceLine: string;
    valuesLine?: string;
    ctaAbout: string;
    ctaWomen: string;
    ctaCouples: string;
    ctaWorkshops: string;
    ctaContact: string;
    /** WhatsApp intro-call button. Kept in content while homepage.contact.enabled is false. */
    freeCallCta?: string;
    scroll: string;
    photo: string;
    photoAlt: string;
    photoFocalX: number;
    photoFocalY: number;
  };
  breath: { label: string; title: string; wordIn: string; wordHold: string; wordOut: string; note: string };
  circle: { label: string; title: string; body: string; caption: string; alt: string };
  band: { photo: string; caption: string; alt: string };
  aboutSection: {
    label: string;
    title: string;
    photo: string;
    photoAlt: string;
    /** First line under the about heading. The paragraphs below stay as written. */
    greeting?: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    /** Full /about page: four headed chapters, each with its own photo. */
    sections: {
      title: string;
      photo: string;
      photoAlt: string;
      shape: 'portrait' | 'landscape';
      blocks: (
        | { type: 'paragraph'; text: string }
        | { type: 'buttons'; items: { label: string; to: string }[] }
      )[];
    }[];
    closing: { love: string; name: string };
  };
  storySection: {
    label: string;
    title: string;
    lead: string;
    paragraphs: string[];
    meta: string;
    photos: { src: string; alt: string }[];
  };
  wordsSection: { label: string; items: { quote: string; name: string; featured?: boolean; workshopSlug?: string }[] };
  freeCall: { label: string; title: string; body: string; cta: string; note: string };
  socialSection: { label: string; title: string; sub: string };
  astro: {
    label: string;
    title: string;
    sub: string;
    sunLabel: string;
    moonLabel: string;
    litWord: string;
    findTitle: string;
    findSub: string;
    monthLabel: string;
    dayLabel: string;
    reveal: string;
    yourSign: string;
    again: string;
    moonPhases: {
      new: string; waxingCrescent: string; firstQuarter: string; waxingGibbous: string;
      full: string; waningGibbous: string; lastQuarter: string; waningCrescent: string;
    };
  };
  contact: {
    line: string; sub: string; whatsapp: string; whatsappText?: string; instagram: string;
    formName: string; formNamePlaceholder: string;
    formMessage: string; formMessagePlaceholder: string;
    formSubmit: string; formNote: string;
    groupTitle: string; groupText: string; groupCta: string;
  };
  footer: { place: string; credit: string };
};

const CONTENT: Record<Lang, Content> = {
  en: en as Content,
  he: he as Content,
};

export const DEFAULT_LANG: Lang = 'he'; // Hebrew is the default; 'en' kept for a future language switch
export const DIR: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', he: 'rtl' };

export const lang: Lang = DEFAULT_LANG;
export const content: Content = CONTENT[lang];
export const dir = DIR[lang];
