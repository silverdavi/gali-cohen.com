import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { HeroPortrait } from './HeroPortrait';
import { KineticText } from './KineticText';
import { content, site } from '../content';
import { getHomepageConfig, getUpcomingWorkshops } from '../cms/queries';

// Trimmed to what a visitor needs in a few seconds: who she is, who it's for,
// what she offers, where to go next - the old kicker/romanized-name/role/lead
// stack duplicated the same identity three times over. The fuller bio moved
// to /about.
//
// Structure: <header class="hero"> carries the full-viewport-width background
// (glows, gradients); everything else sits inside the constrained/centered
// .hero-container. Column order (portrait right, copy left) is set explicitly
// in CSS via .hero-container's own `direction: ltr` (see index.css) rather
// than left to RTL's natural column-reversal - the DOM order below (copy
// first, portrait second) is the reading/tab order and is intentionally NOT
// the same as the visual left-to-right order.
export function Hero() {
  const { profile, hero, aboutSection } = content;
  const showFreeCall = getHomepageConfig().contact.enabled;
  const nextWorkshop = getUpcomingWorkshops(1)[0];
  const workshopTo = nextWorkshop ? `/workshops/${nextWorkshop.slug}` : '/workshops';
  return (
    <header className="hero" id="top">
      <div className="hero-container">
        <div className="hero-copy">
          <KineticText as="h1" className="hero-name" text={profile.name} stagger={90} />
          <Reveal delay={0.12}>
            <p className="hero-tagline">{hero.tagline}</p>
          </Reveal>
          {hero.audienceLine && (
            <Reveal delay={0.18}>
              <p className="hero-audience">{hero.audienceLine}</p>
            </Reveal>
          )}
          {hero.valuesLine && (
            <Reveal delay={0.2}>
              <p className="hero-values">{hero.valuesLine}</p>
            </Reveal>
          )}
          <Reveal delay={0.22}>
            <div className="hero-bio">
              {aboutSection.greeting && <p className="hero-bio-greeting">{aboutSection.greeting}</p>}
              {aboutSection.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="hero-ctas">
              {(hero.ctaSecondary || hero.ctaPrimary) && (
                <div className="hero-cta-row">
                  {hero.ctaSecondary && (
                    <Link className="btn btn-ghost hero-cta-contact" to="/contact">{hero.ctaSecondary}</Link>
                  )}
                  {hero.ctaPrimary && (
                    <Link className="btn btn-primary" to={workshopTo}>{hero.ctaPrimary}</Link>
                  )}
                </div>
              )}
              {hero.ctaTantra && (
                <Link className="btn btn-ghost hero-cta-tantra" to="/workshops/private-tantra-couples">{hero.ctaTantra}</Link>
              )}
              {showFreeCall && hero.freeCallCta && (
                <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">{hero.freeCallCta}</a>
              )}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.16} y={28} className="hero-portrait-col">
          <HeroPortrait />
        </Reveal>
      </div>
      {hero.scroll && <a className="hero-scroll" href="#services">{hero.scroll}</a>}
    </header>
  );
}
