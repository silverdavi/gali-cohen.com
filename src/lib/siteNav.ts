// Single source of truth for the top nav and footer. Every entry is a real
// page. The list and order are the site menu Gali asked for.
import { content } from '../content';
import { getAllWorkshops, getAllShows } from '../cms/queries';
import { sectionEnabled } from './sections';

type NavItem = { path: string; label: string; visible: boolean };

const ITEMS: NavItem[] = [
  { path: '/', label: content.nav.home, visible: true },
  { path: '/about', label: content.nav.about, visible: true },
  { path: '/services/individual-guidance-women', label: content.nav.women, visible: true },
  { path: '/services/couples-guidance', label: content.nav.couples, visible: true },
  { path: '/workshops', label: content.nav.events, visible: getAllWorkshops().length > 0 },
  { path: '/lectures', label: content.nav.lectures, visible: true },
  { path: '/podcast', label: content.nav.podcast, visible: sectionEnabled('podcast') && getAllShows().length > 0 },
  { path: '/contact', label: content.nav.contact, visible: true },
];

export const siteNav = ITEMS.filter((s) => s.visible).map(({ path, label }) => ({ path, label }));
