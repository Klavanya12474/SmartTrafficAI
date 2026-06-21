import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

const pieData = [
  { name: "No Helmet", value: 15 },
  { name: "Triple Riding", value: 10 },
];

const COLORS = ["#ef4444", "#f59e0b"];

const areaData = [
  { area: "MG Road", risk: 92 },
  { area: "Whitefield", risk: 84 },
  { area: "Electronic City", risk: 68 },
  { area: "Koramangala", risk: 40 },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <div className="w-64 bg-slate-900 border-r border-slate-800 p-6">

        <h1 className="text-2xl font-bold mb-10">
          SmartTrafficAI
        </h1>

        <div className="space-y-4 text-slate-300">
          <div>Dashboard</div>
          <div>Threat Intelligence</div>
          <div>Violations</div>
          <div>Officer Assignment</div>
          <div>Project Overview</div>
        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">

        <h1 className="text-4xl font-bold">
          Traffic Threat Intelligence Platform
        </h1>

        <p className="text-slate-400 mt-2">
          Real-Time Violation Analytics & Enforcement Prioritization
        </p>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mt-10">

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3>Total Violations</h3>
            <p className="text-4xl font-bold mt-3">25</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3>High Risk Drivers</h3>
            <p className="text-4xl font-bold mt-3 text-red-500">8</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3>Threat Index</h3>
            <p className="text-4xl font-bold mt-3 text-yellow-400">82</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h3>Active Assignments</h3>
            <p className="text-4xl font-bold mt-3 text-green-400">4</p>
          </div>

        </div>

        {/* Threat Intelligence */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Threat Intelligence
          </h2>

          <div className="bg-slate-900 rounded-2xl overflow-hidden">

            <table className="w-full">

              <thead className="bg-slate-800">
                <tr>
                  <th className="text-left p-4">Vehicle</th>
                  <th className="text-left p-4">Threat Score</th>
                  <th className="text-left p-4">Category</th>
                  <th className="text-left p-4">Recommendation</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td className="p-4">TS09AB1234</td>
                  <td className="p-4 text-red-500">98</td>
                  <td className="p-4">Critical</td>
                  <td className="p-4">Deploy Officer</td>
                </tr>

                <tr>
                  <td className="p-4">AP39XY5678</td>
                  <td className="p-4 text-orange-400">85</td>
                  <td className="p-4">High</td>
                  <td className="p-4">Monitor</td>
                </tr>

              </tbody>

            </table>

          </div>
        </div>

        {/* Area Risk */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Area Risk Intelligence
          </h2>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-900 p-6 rounded-2xl border border-red-500">
              <h3 className="text-xl font-bold">
                MG Road
              </h3>

              <p className="text-red-400 mt-3">
                Risk Score: 92
              </p>

              <p className="mt-3 text-slate-400">
                Officer Deployment Recommended
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-orange-500">
              <h3 className="text-xl font-bold">
                Whitefield
              </h3>

              <p className="text-orange-400 mt-3">
                Risk Score: 84
              </p>

              <p className="mt-3 text-slate-400">
                Increased Monitoring Recommended
              </p>
            </div>

          </div>

        </div>

        {/* Charts */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Violation Analytics
          </h2>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-900 p-6 rounded-2xl">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={100}>
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={areaData}>
                  <XAxis dataKey="area" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="risk" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>

        </div>

        {/* Project Overview */}
        <div className="mt-10 bg-slate-900 p-8 rounded-2xl">

          <h2 className="text-3xl font-bold text-blue-400 mb-6">
            Project Overview
          </h2>

          <p className="text-slate-300 leading-8">
            SmartTrafficAI is an AI-powered Traffic Threat Intelligence Platform
            designed to identify repeat offenders, analyze high-risk areas,
            generate threat scores, and provide enforcement recommendations.
          </p>

          <div className="grid grid-cols-2 gap-8 mt-8">

            <div>
              <h3 className="text-xl font-bold text-green-400 mb-4">
                Implemented Features
              </h3>

              <ul className="space-y-2">
                <li>✅ Vehicle Detection</li>
                <li>✅ Number Plate OCR</li>
                <li>✅ Violation Database</li>
                <li>✅ Threat Intelligence</li>
                <li>✅ Risk Analysis</li>
                <li>✅ Officer Recommendations</li>
                <li>✅ Analytics Dashboard</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">
                Future Roadmap
              </h3>

              <ul className="space-y-2">
                <li>🚀 Helmet Detection</li>
                <li>🚀 Triple Riding Detection</li>
                <li>🚀 Live CCTV Monitoring</li>
                <li>🚀 Automatic Alerts</li>
                <li>🚀 Traffic Heatmaps</li>
                <li>🚀 Smart Enforcement</li>
              </ul>
            </div>

          </div>

          <div className="mt-8 bg-slate-950 p-6 rounded-xl">

            <h3 className="text-red-400 text-xl font-bold mb-4">
              Prototype Notice
            </h3>

            <p className="text-slate-400">
              Due to hackathon time constraints, certain violation records
              and analytics shown in the dashboard are represented using
              sample data to demonstrate the complete workflow and
              scalability of the platform.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;