export default function StatCard({ icon, tone = 'blue', label, value }) {
  return (
    <div className="stat-card">
      <span className={'stat-icon ' + tone}>{icon}</span>
      <div className="stat-card-body">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}
