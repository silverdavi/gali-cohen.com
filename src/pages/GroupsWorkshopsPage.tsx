import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { workshopsGroups, workshopsHeading } from '../cms/queries';
import { content, site } from '../content';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

export function GroupsWorkshopsPage() {
  const groups = workshopsGroups;
  useDocumentMeta(
    groups ? `${groups.title} · גלי גאולה כהן` : 'הדף לא נמצא',
    groups?.intro,
  );
  if (!groups) return <NotFoundPage />;

  const whatsapp = `${site.whatsapp}?text=${encodeURIComponent(groups.whatsappText)}`;

  return (
    <div className="container page groups-page">
      <Breadcrumbs items={[{ label: content.nav.events, path: '/workshops' }, { label: groups.title }]} />
      <SectionHead label={workshopsHeading.label} title={groups.title} sub={groups.intro} as="h1" />
      <Reveal>
        <ul className="groups-options">
          {groups.options.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
        <a
          className="btn btn-primary btn-whatsapp groups-cta"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          {groups.cta}
        </a>
      </Reveal>
    </div>
  );
}
