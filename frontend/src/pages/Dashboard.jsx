function Dashboard() {
  return (
    <div className="dashboard">

      <aside className="sidebar">

        <h2>IntervueAI</h2>

        <ul>
          <li>Dashboard</li>
          <li>Mock Interview</li>
          <li>Resume Analyzer</li>
          <li>Profile</li>
        </ul>

      </aside>

      <main className="dashboard-content">

        <h1>Welcome Back 👋</h1>

        <div className="stats">

          <div className="stat-card">
            Interviews Taken
            <h2>12</h2>
          </div>

          <div className="stat-card">
            Average Score
            <h2>89%</h2>
          </div>

          <div className="stat-card">
            ATS Score
            <h2>91%</h2>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;