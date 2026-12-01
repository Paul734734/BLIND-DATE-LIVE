import "./statsbar.css";

const STATS = [
  { icon: "💗", value: "98%", label: "Compatibilité" },
  { icon: "🏆", value: "+10K", label: "Couples" },
  { icon: "🔴", value: "LIVE", label: "Chaque semaine" },
];

export function StatsBar() {
  return (
    <aside className="bdl-stats" aria-label="Chiffres clés">
      {STATS.map((s) => (
        <div key={s.label} className="bdl-stats__item">
          <span className="bdl-stats__icon" aria-hidden="true">{s.icon}</span>
          <div>
            <strong>{s.value}</strong>
            <small>{s.label}</small>
          </div>
        </div>
      ))}
    </aside>
  );
}
