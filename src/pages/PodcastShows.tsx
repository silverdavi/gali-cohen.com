import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getAllShows, podcastHeading } from '../cms/queries';
import { content } from '../content';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { Link } from 'react-router-dom';

function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

// One enabled show opens straight onto its episodes. A second live show
// would bring the chooser back, because then there is a real choice to make.
export function PodcastShows() {
  const shows = getAllShows();
  const onlyShow = shows.length === 1 ? shows[0] : undefined;
  useDocumentMeta(
    onlyShow ? `${onlyShow.name} · גלי גאולה כהן` : `${podcastHeading.title} · גלי גאולה כהן`,
    onlyShow?.desc || podcastHeading.sub,
  );

  if (onlyShow) {
    return (
      <div className="container page">
        <Breadcrumbs items={[{ label: content.nav.podcast }]} />
        <SectionHead label={podcastHeading.label} title={onlyShow.name} sub={onlyShow.desc} as="h1" />
        <div className="episode-grid">
          {onlyShow.episodes.map((episode, i) => (
            <Reveal key={episode.slug} delay={i * 0.05}>
              <article className="episode-card">
                {episode.coverImage && (
                  <img src={episode.coverImage} alt="" loading="lazy" decoding="async" />
                )}
                <div className="episode-card-body">
                  <h2 className="episode-card-title">{episode.title}</h2>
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
      </div>
    );
  }

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: content.nav.podcast }]} />
      <SectionHead label={podcastHeading.label} title={podcastHeading.title} sub={podcastHeading.sub} as="h1" />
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
    </div>
  );
}
