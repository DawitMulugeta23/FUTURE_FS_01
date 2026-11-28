export default function SectionHeading({
  icon: Icon,
  title,
  subtitle,
  action,
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-main">
        {Icon && <Icon size={20} className="section-heading-icon" aria-hidden="true" />}
        <h2>{title}</h2>
      </div>
      {subtitle && <p>{subtitle}</p>}
      {action && <div className="section-heading-action">{action}</div>}
    </div>
  );
}
