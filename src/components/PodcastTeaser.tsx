import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { getAllShows, podcastHeading } from '../cms/queries';

// Home teaser - part of the combined "content" group. One live show goes
// straight to /podcast, where every episode is listed.
export function PodcastTeaser() {
  const shows = getAllShows();
  if (shows.length === 0) return null;
  const onlyShow = shows.length === 1;

  return (
    <div className="content-teaser-group">
      <h3 className="content-teaser-heading">{podcastHeading.title}</h3>
      <div className="shows-grid">
        {shows.map((s, i) => {
          const listenable = !s.status;
          const to = onlyShow ? '/podcast' : `/podcast/${s.slug}`;
          return (
            <Reveal key={s.slug} delay={i * 0.08}>
              {listenable ? (
                <Link className="show" to={to}>
                  {s.coverImage && (
                    <span className="show-media">
                      <img src={s.coverImage} alt="" loading="lazy" decoding="async" />
                      <span className="show-play" aria-hidden>
                        <svg viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z" /></svg>
                      </span>
                    </span>
                  )}
                  <div className="show-body">
                    <h3 className="show-name">{s.name}</h3>
                    <p className="show-desc">{s.desc}</p>
                    <span className="show-cta">{podcastHeading.cta}</span>
                  </div>
                </Link>
              ) : (
                <div className="show is-soon">
                  <div className="show-body">
                    <h3 className="show-name">{s.name}</h3>
                    <p className="show-desc">{s.desc}</p>
                    <span className="show-soon">{s.status}</span>
                  </div>
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
