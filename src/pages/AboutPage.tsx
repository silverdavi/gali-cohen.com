import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { content } from '../content';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { photoSources } from '../lib/photo';

function firstParagraph(blocks: (typeof content.aboutSection.sections)[number]['blocks']) {
  const block = blocks.find((item) => item.type === 'paragraph');
  return block && block.type === 'paragraph' ? block.text : '';
}

// Full about page: four headed chapters, each with its own photo, so the
// longer bio is not one unbroken block of text.
export function AboutPage() {
  const { aboutSection } = content;
  const lead = firstParagraph(aboutSection.sections[0]?.blocks ?? []);
  useDocumentMeta(`${aboutSection.sections[0]?.title ?? aboutSection.title} · גלי גאולה כהן`, lead.slice(0, 160));

  return (
    <div className="container page about-page">
      <Breadcrumbs items={[{ label: content.nav.about }]} />
      {aboutSection.sections.map((section, index) => (
        <section
          className={`about-chapter${index % 2 === 1 ? ' is-flip' : ''}${section.shape === 'landscape' ? ' is-landscape' : ''}`}
          key={section.title}
        >
          <SectionHead label={aboutSection.label} title={section.title} as={index === 0 ? 'h1' : 'h2'} />
          <div className="about-chapter-grid">
            <Reveal delay={0.06} className="about-chapter-copy">
              <div className="about-text">
                {section.blocks.map((block, blockIndex) => {
                  if (block.type === 'buttons') {
                    return (
                      <p className="about-chapter-actions" key={`buttons-${blockIndex}`}>
                        {block.items.map((item, itemIndex) => (
                          <span key={item.to}>
                            {itemIndex > 0 && <span className="about-chapter-sep" aria-hidden="true"> | </span>}
                            <Link className="about-chapter-link" to={item.to}>
                              {item.label}
                            </Link>
                          </span>
                        ))}
                      </p>
                    );
                  }
                  return <p key={block.text.slice(0, 32)}>{block.text}</p>;
                })}
              </div>
            </Reveal>
            <Reveal delay={0.12} className="about-chapter-photo">
              <img
                {...photoSources(section.photo)}
                sizes={section.shape === 'landscape' ? '(max-width: 880px) 92vw, 520px' : '(max-width: 880px) 86vw, 380px'}
                alt={section.photoAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </Reveal>
          </div>
        </section>
      ))}
      <Reveal>
        <p className="about-closing">
          {aboutSection.closing.love}
          <br />
          {aboutSection.closing.name}
        </p>
      </Reveal>
    </div>
  );
}
