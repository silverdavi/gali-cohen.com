import { Link, useParams } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Cinemagraph } from '../components/Cinemagraph';
import { getServiceCategoryBySlug, formatPrice, servicesAboutLink } from '../cms/queries';
import { content } from '../content';
import { clipFor } from '../clips';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

function TrackTitle({ title }: { title: string }) {
  const at = title.indexOf(' - ');
  if (at < 0) return title;
  return (
    <>
      <span className="practice-title-part">{title.slice(0, at + 2)}</span>
      {' '}
      <span className="practice-title-part">{title.slice(at + 3)}</span>
    </>
  );
}

function PriceText({ text, breakBeforeNote = false }: { text: string; breakBeforeNote?: boolean }) {
  const at = text.indexOf(' (');
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      {breakBeforeNote ? <br /> : ' '}
      ({text.slice(at + 2)}
    </>
  );
}

export function ServiceCategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getServiceCategoryBySlug(categorySlug) : undefined;

  useDocumentMeta(
    category ? `${category.title} · גלי גאולה כהן` : 'הדף לא נמצא',
    category?.metaDescription,
  );

  if (!category) return <NotFoundPage />;

  return (
    <div className="container page guidance-page">
      <Breadcrumbs items={[{ label: category.title }]} />
      <SectionHead
        label={content.nav.services}
        title={category.title}
        as="h1"
      />
      {(category.slug === 'individual-guidance-women' || category.slug === 'couples-guidance') && servicesAboutLink && (
        <p className="service-about-link">
          <Link className="about-chapter-link" to="/about">
            {servicesAboutLink}
          </Link>
        </p>
      )}
      {category.processSteps.length > 0 && (
        <div className="process-steps">
          {category.processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05} className="process-step">
              <span className="process-step-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-body">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      )}
      {category.tracks.length > 0 ? (
        <div className="practices-list">
          {category.tracks.map((track, i) => (
            <Reveal key={track.title} delay={i * 0.05}>
              <article className="practice">
                <div className="practice-main">
                  {track.note && <p className="practice-meta">{track.note}</p>}
                  <h3 className="practice-title"><TrackTitle title={track.title} /></h3>
                  <p className="practice-body">{track.body}</p>
                  {track.price.type === 'fixed' && track.price.amount != null && (
                    <p className={`practice-price${track.price.unit === 'ten-sessions' ? ' practice-price-process' : ' practice-price-single'}`}>
                      <PriceText text={track.priceLabel || formatPrice(track.price)} breakBeforeNote={track.price.unit === 'ten-sessions'} />
                    </p>
                  )}
                </div>
                {track.photo && (
                  <Cinemagraph className="practice-photo" src={track.photo} clip={clipFor(track.photo)} alt={track.photoAlt} />
                )}
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="category-empty">
            <Cinemagraph className="about-photo" src={category.photo} clip={clipFor(category.photo)} alt={category.photoAlt} />
            <Link className="btn btn-primary" to="/workshops">ללוח הסדנאות הקרובות</Link>
          </div>
        </Reveal>
      )}
    </div>
  );
}
