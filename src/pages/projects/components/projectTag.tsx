import { useLanguage } from '../../../common/i18n';

const tagLabelMap: Record<string, string> = {
  'Design to code': 'Design to code',
};

export default function ProjectTag(props: { name: string }) {
  const { language } = useLanguage();
  const { name } = props;
  const label = language === 'en' ? tagLabelMap[name] || name : name;

  return <span className="project-tag">{label}</span>;
}
