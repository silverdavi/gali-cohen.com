import { Reveal } from './Reveal';
import { Breadcrumbs } from './Breadcrumbs';
import { content, site } from '../content';
import { useMagnetic } from '../useMagnetic';

// Contact page: the quiet WhatsApp group first, then one direct WhatsApp
// button to Gali. No name, email, or message form.
export function Contact({ titleAs: Title = 'h2' }: { titleAs?: 'h1' | 'h2' } = {}) {
  const { contact } = content;
  const magnetic = useMagnetic();
  const groupMagnetic = useMagnetic();
  const whatsapp = contact.whatsappText
    ? `${site.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`
    : site.whatsapp;

  return (
    <div className="contact" id="contact">
      {Title === 'h1' && <Breadcrumbs items={[{ label: content.nav.contact }]} />}
      <Reveal>
        {Title === 'h1' && site.whatsappGroup?.trim() && (
          <aside className="contact-group">
            <h2 className="contact-group-title">{contact.groupTitle}</h2>
            <p className="contact-group-text">{contact.groupText}</p>
            <a
              className="btn btn-primary btn-whatsapp"
              href={site.whatsappGroup.trim()}
              target="_blank"
              rel="noopener noreferrer"
              {...groupMagnetic}
            >
              {contact.groupCta}
            </a>
          </aside>
        )}
        <p className="contact-sub">{contact.sub}</p>
        <a
          className="btn btn-primary btn-whatsapp"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          {...magnetic}
        >
          {contact.whatsapp}
        </a>
      </Reveal>
    </div>
  );
}
