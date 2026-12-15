
const DashboardCard = ({ title, value, icon: Icon, color, change }) => {
  return (
    <div className="dashboard-card">
      <div className="card-top">
        <div>
          <p className="card-title">{title}</p>
          <h2>{value}</h2>
        </div>

        <div
          className="card-icon"
          style={{ backgroundColor: color }}
        >
          <Icon size={25} color="#ffffff" />
        </div>
      </div>

      <div className="card-bottom">
        <span className="card-change">{change}</span>
        <span>from last month</span>
      </div>
    </div>
  )
}

export default DashboardCard
