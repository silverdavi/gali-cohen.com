import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import { Cinemagraph } from './Cinemagraph';
import { getWorkshopBySlug } from '../cms/queries';
import { clipFor } from '../clips';

// A private session for one couple, kept apart from personal processes and
// from the upcoming group workshops.
export function PrivateTantraTeaser() {
  const workshop = getWorkshopBySlug('private-tantra-couples');
  if (!workshop?.image) return null;

  return (
    <section className="section" id="private-tantra">
      <div className="container">
        <SectionHead label="סדנה פרטית" title="סדנת טנטרה פרטית לזוגות" />
        <Reveal>
          <article className="private-tantra-card">
            <div className="private-tantra-media">
              <Cinemagraph
                src={workshop.image}
                clip={clipFor(workshop.image)}
                alt={workshop.title}
                sizes="(max-width: 880px) 92vw, 560px"
                style={{ objectPosition: `${workshop.imageFocalX ?? 50}% ${workshop.imageFocalY ?? 30}%` }}
              />
            </div>
            <div className="private-tantra-copy">
              <p>סדנה חוויתית פרטית ואינטימית לזוג אחד, מותאמת לצרכים שלכם, להעמקת החיבור, התקשורת והאינטימיות.</p>
              <p>המפגש מעמיק הקשבה ומגע קשוב, ומזמין אתכם להתקרב מחדש לאהבה ולעונג.</p>
              <Link className="btn btn-primary" to="/workshops/private-tantra-couples">לפרטים ותיאום סדנה פרטית</Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
