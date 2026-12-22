import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { HeroPortrait } from './HeroPortrait';
import { KineticText } from './KineticText';
import { content } from '../content';

// Homepage opening is kept short: name, tagline, audience, values, then
// five stacked routes. The longer bio lives on /about.
//
// Structure: <header class="hero"> carries the full-viewport-width background
// (glows, gradients); everything else sits inside the constrained/centered
// .hero-container. Column order (portrait right, copy left) is set explicitly
// in CSS via .hero-container's own `direction: ltr` (see index.css) rather
// than left to RTL's natural column-reversal - the DOM order below (copy
// first, portrait second) is the reading/tab order and is intentionally NOT
// the same as the visual left-to-right order.
export function Hero() {
  const { profile, hero } = content;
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
          <Reveal delay={0.26}>
            <div className="hero-ctas hero-ctas-stacked">
              <Link className="btn btn-primary" to="/about">{hero.ctaAbout}</Link>
              <Link className="btn btn-ghost" to="/services/individual-guidance-women">{hero.ctaWomen}</Link>
              <Link className="btn btn-ghost" to="/services/couples-guidance">{hero.ctaCouples}</Link>
              <Link className="btn btn-ghost" to="/workshops">{hero.ctaWorkshops}</Link>
              <Link className="btn btn-ghost" to="/contact">{hero.ctaContact}</Link>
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
