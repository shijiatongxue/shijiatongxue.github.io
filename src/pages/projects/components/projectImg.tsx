export interface ProjectImageProps {
  imageUrl: string;
  bgColor?: 'red' | 'dark' | 'orange' | string;
  fit?: 'cover' | 'contain';
  className?: string;
}

const bgColorMap = {
  red: '#E23839',
  dark: '#022516',
  orange: '#ED7854',
};

export default function ProjectImage(props: ProjectImageProps) {
  const { bgColor, fit = 'cover', className } = props;
  const backgroundColor =
    fit === 'contain'
      ? (bgColor && bgColorMap[bgColor as keyof typeof bgColorMap]) || bgColor || bgColorMap.dark
      : 'var(--site-surface-subtle)';

  return (
    <div
      className={`project-media${fit === 'contain' ? ' project-media--contain' : ''}${className ? ` ${className}` : ''}`}
      style={{ background: backgroundColor }}
    >
      <img src={props.imageUrl} alt="" loading="lazy" />
    </div>
  );
}
