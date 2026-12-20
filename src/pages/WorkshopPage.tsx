import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Cinemagraph } from '../components/Cinemagraph';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WorkshopSignupModal } from '../components/WorkshopSignupModal';
import { getWorkshopBySlug, getRelatedWorkshops, formatWorkshopPrice, workshopShareMeta } from '../cms/queries';
import { content } from '../content';
import { clipFor } from '../clips';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { formatTimeRange } from '../lib/formatDate';
import { workshopWhatsappHref } from '../lib/workshopWhatsapp';
import { photoSources } from '../lib/photo';
import type { WorkshopFeedback } from '../cms/types';
import { NotFoundPage } from './NotFoundPage';

function withBreaks(lines: string[]) {
  return lines.map((line, m) => (
    <span key={m}>
      {isolateTimeRanges(line)}
      {m < lines.length - 1 && <br />}
    </span>
  ));
}

// A bare "20:00-23:00" inside Hebrew flips to "23:00-20:00". Keep the range LTR.
function isolateTimeRanges(line: string) {
  return line.split(/(\d{1,2}:\d{2}-\d{1,2}:\d{2})/g).map((part, i) => (
    /^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(part) ? <span key={i} dir="ltr">{part}</span> : part
  ));
}

// "מה מחכה לכם:" is a real list. Other description lines keep their breaks.
function WorkshopDescription({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="legal-body">
      {blocks.map((block, n) => {
        const lines = block.split('\n');
        const bulletAt = lines.findIndex((line) => line.trim().startsWith('•'));
        const isWaitingList = bulletAt > 0 && lines[bulletAt - 1].includes('מה מחכה לכם');
        if (!isWaitingList) return <p key={n}>{withBreaks(lines)}</p>;
        const items = lines.slice(bulletAt).map((line) => line.trim().replace(/^•\s*/, '')).filter(Boolean);
        return (
          <div className="workshop-desc-points" key={n}>
            <p>{withBreaks(lines.slice(0, bulletAt))}</p>
            <ul className="workshop-desc-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function FeedbackPhotos({ feedback }: { feedback: WorkshopFeedback }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const current = open == null ? null : feedback.images[open];
  return (
    <section className="workshop-feedback" id="workshop-feedback">
      <h2 className="workshop-subhead">{feedback.title}</h2>
      <div className="workshop-feedback-photos">
        {feedback.images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            className="workshop-feedback-photo"
            onClick={() => setOpen(i)}
          >
            <img src={image.src} alt={image.alt} />
          </button>
        ))}
      </div>
      {current && (
        <div className="reader-scrim" onClick={() => setOpen(null)}>
          <figure
            className="feedback-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="reader-close" type="button" aria-label="סגירה" onClick={() => setOpen(null)}>
              <svg viewBox="0 0 24 24" aria-hidden focusable="false"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <img src={current.src} alt={current.alt} />
          </figure>
        </div>
      )}
    </section>
  );
}

const STATUS_NOTE: Record<string, string> = {
  'sold-out': 'הסדנה מלאה - אפשר להשאיר פרטים לרשימת המתנה.',
  cancelled: 'הסדנה בוטלה.',
  completed: 'הסדנה הזו כבר התקיימה.',
};

// A dated, experiential page rather than a plain product card (brief: hero
// image, emotional intro, what-happens/who-for, practical details, FAQ,
// related workshops) - every piece past the hero/meta/desc/price/CTA that
// already existed is optional and renders nothing until Gali supplies real
// copy for it, same discipline as the rest of the site.
export function WorkshopPage() {
  const { slug } = useParams<{ slug: string }>();
  const w = slug ? getWorkshopBySlug(slug) : undefined;
  const [signingUp, setSigningUp] = useState(false);

  const share = w ? workshopShareMeta(w) : undefined;
  useDocumentMeta(share ? share.title : 'הדף לא נמצא', share?.description);

  if (!w) return <NotFoundPage />;

  const note = STATUS_NOTE[w.status];
  const canSignUp = w.status === 'upcoming';
  const related = getRelatedWorkshops(w);
  const when = formatTimeRange(w.time, w.endTime);

  return (
    <div className="container page workshop-page">
      <Breadcrumbs items={[{ label: content.nav.events, path: '/workshops' }, { label: w.title }]} />
      {(w.promoVideo || w.image) && (
        <Reveal>
          {w.promoVideo ? (
            <div className="workshop-page-media is-hero-video">
              <video
                controls
                playsInline
                preload="metadata"
                poster={w.promoPoster || undefined}
                aria-label={w.title}
              >
                <source src={w.promoVideo} type="video/mp4" />
              </video>
            </div>
          ) : (
            <div className={w.imageFull ? 'workshop-page-media is-full' : 'workshop-page-media'}>
              <Cinemagraph
                src={w.image}
                clip={clipFor(w.image)}
                alt={w.title}
                sizes="(max-width: 880px) 92vw, 1100px"
                style={w.imageFocalX != null ? { objectPosition: `${w.imageFocalX}% ${w.imageFocalY ?? 50}%` } : undefined}
              />
            </div>
          )}
        </Reveal>
      )}

      <Reveal delay={0.06} className="workshop-page-body">
        <p className="practice-meta">
          {w.dateLabel}
          {when && ` · ${when}`}
          {w.location && ` · ${w.location}`}
        </p>
        <h1 className="legal-title">{w.title}</h1>
        {w.subtitle && <p className="workshop-page-subtitle">{w.subtitle}</p>}
        {note && <p className="workshop-status-note">{note}</p>}
        {w.intro && <p className="workshop-intro">{w.intro}</p>}

        <WorkshopDescription text={w.desc} />

        {w.whatHappens && (
          <div className="workshop-subsection">
            <h2 className="workshop-subhead">מה קורה בסדנה</h2>
            <p>{w.whatHappens}</p>
          </div>
        )}

        {w.whoFor && (
          <div className="workshop-subsection">
            <h2 className="workshop-subhead">למי זה מתאים</h2>
            <p>{w.whoFor}</p>
          </div>
        )}

        <div className="workshop-practical">
          <div>
            <p className="practice-price">{formatWorkshopPrice(w)}</p>
            {w.capacity && <p className="workshop-capacity">{w.capacity}</p>}
          </div>
          {canSignUp && (
            <div className="workshop-signup">
              {w.registration && <p className="workshop-registration">{w.registration}</p>}
              {w.groupUrl && (
                <a className="btn btn-primary workshop-group-btn" href={w.groupUrl} target="_blank" rel="noopener noreferrer">
                  הצטרפות לקבוצת הווטסאפ של אקסטטיקקאו
                </a>
              )}
              {w.hasSignupLink ? (
                <a
                  className="workshop-teaser-cta"
                  href={/wa\.me|whatsapp/i.test(w.signupHref) ? workshopWhatsappHref(w) : w.signupHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  לפרטים והרשמה
                </a>
              ) : !w.registration ? (
                <button type="button" className="btn btn-primary workshop-cta" onClick={() => setSigningUp(true)}>
                  לפרטים והרשמה
                </button>
              ) : null}
            </div>
          )}
        </div>

        {signingUp && !w.registration && <WorkshopSignupModal workshop={w} onClose={() => setSigningUp(false)} />}

        {content.wordsSection.items
          .filter((item) => item.workshopSlug === w.slug)
          .map((item) => (
            <figure className="workshop-quote" key={item.name}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>{item.name}</figcaption>
            </figure>
          ))}

        {w.feedback && <FeedbackPhotos feedback={w.feedback} />}

        {w.gallery.length > 0 && (
          <div className="workshop-gallery">
            {w.gallery.map((src) => (
              <figure key={src}>
                <img
                  {...photoSources(src)}
                  alt={w.title}
                  sizes="(max-width: 880px) 46vw, 360px"
                />
              </figure>
            ))}
          </div>
        )}

        {w.faq.length > 0 && (
          <div className="workshop-faq">
            <h2 className="workshop-subhead">שאלות נפוצות</h2>
            <div className="faq-list">
              {w.faq.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary className="faq-q">
                    {item.q}
                    <span className="faq-mark" aria-hidden />
                  </summary>
                  <p className="faq-a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
      </Reveal>

      {related.length > 0 && (
        <div className="workshop-related">
          <h2 className="section-title">סדנאות נוספות שיכולות לעניין אתכם</h2>
          <div className="workshop-teaser-grid">
            {related.map((rw, i) => (
              <Reveal key={rw.slug} delay={i * 0.06} className="col-third">
                <Link className="workshop-teaser-card" to={`/workshops/${rw.slug}`}>
                  <div className="workshop-teaser-media">
                    {rw.image && <Cinemagraph src={rw.image} clip={clipFor(rw.image)} alt={rw.title} />}
                    {rw.status === 'sold-out' && <span className="workshop-badge">אזל</span>}
                  </div>
                  <h3 className="workshop-teaser-title">{rw.title}</h3>
                  {rw.subtitle && <p className="workshop-teaser-subtitle">{rw.subtitle}</p>}
                  <p className="workshop-teaser-date">{rw.dateLabel}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
