import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getAllShows, getAllArticles, blogHeading, podcastHeading, isExternal } from '../cms/queries';
import { content } from '../content';
import { formatDateHe } from '../lib/formatDate';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { Link } from 'react-router-dom';

function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

// Content page for the menu item "פודקאסט ותוכן". Podcasts show now.
// Articles appear only when real posts exist in blog.yaml. An empty list
// stays omitted so the page never looks like it already has articles.
export function PodcastShows() {
  const shows = getAllShows();
  const articles = getAllArticles();
  const onlyShow = shows.length === 1 ? shows[0] : undefined;
  useDocumentMeta(
    `${content.nav.podcast} · גלי גאולה כהן`,
    onlyShow?.desc || podcastHeading.sub,
  );

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: content.nav.podcast }]} />
      <SectionHead
        label={content.nav.podcast}
        title={content.nav.podcast}
        sub={onlyShow?.desc || podcastHeading.sub}
        as="h1"
      />

      <section className="content-block" aria-labelledby="content-podcast-heading">
        <h2 id="content-podcast-heading" className="content-block-title">
          {onlyShow ? onlyShow.name : podcastHeading.title}
        </h2>
        {onlyShow ? (
          <div className="episode-grid">
            {onlyShow.episodes.map((episode, i) => (
              <Reveal key={episode.slug} delay={i * 0.05}>
                <article className="episode-card">
                  {episode.coverImage && (
                    <img src={episode.coverImage} alt="" loading="lazy" decoding="async" />
                  )}
                  <div className="episode-card-body">
                    <h3 className="episode-card-title">{episode.title}</h3>
                    {episode.desc && <p className="episode-card-desc">{episode.desc}</p>}
                    {episode.youtubeVideoId && (
                      <a
                        className="btn btn-primary episode-card-cta"
                        href={youtubeWatchUrl(episode.youtubeVideoId)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        לצפייה ביוטיוב
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="shows-grid">
            {shows.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link className={`show${s.status ? ' is-soon' : ''}`} to={`/podcast/${s.slug}`}>
                  {s.coverImage && (
                    <span className="show-media">
                      <img src={s.coverImage} alt="" loading="lazy" decoding="async" />
                    </span>
                  )}
                  <div className="show-body">
                    <h3 className="show-name">{s.name}</h3>
                    <p className="show-desc">{s.desc}</p>
                    {s.status ? <span className="show-soon">{s.status}</span> : <span className="show-cta">{podcastHeading.cta}</span>}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {articles.length > 0 && (
        <section className="content-block" aria-labelledby="content-articles-heading">
          <h2 id="content-articles-heading" className="content-block-title">{blogHeading.title}</h2>
          <div className="blog-grid">
            {articles.map((a, i) => {
              const inner = (
                <>
                  {a.dateISO && <span className="article-date">{formatDateHe(a.dateISO)}</span>}
                  <h3 className="article-title">{a.title}</h3>
                  <p className="article-excerpt">{a.excerpt}</p>
                  <span className="article-more">{blogHeading.cta || 'לקריאה'}</span>
                </>
              );
              return (
                <Reveal key={a.slug} delay={i * 0.06} className="col-third">
                  {a.body ? (
                    <Link className="article" to={`/blog/${a.slug}`}>{inner}</Link>
                  ) : (
                    <a className="article" href={a.href || undefined} {...(a.href && isExternal(a.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {inner}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
