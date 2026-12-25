export default function SectionTitle({ index, label, title }: { index: string; label: string; title: string }) {
  return <div className="section-title">
    <p className="eyebrow">{index} / {label}</p><h2>{title}</h2>
  </div>;
}
