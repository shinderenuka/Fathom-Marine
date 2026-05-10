import { useState, useEffect } from 'react'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Ship as ShipIcon
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts'

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const user = useAuthStore((state) => state.user)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats')
        setStats(response.data)
      } catch (error) {
        console.error('Failed to fetch stats', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <div className="p-8">Loading dashboard...</div>
  if (!stats) return <div className="p-8">Failed to load stats</div>

  const chartData = [
    { name: 'Maintenance', value: stats.maintenance.complianceRate, fill: '#3b82f6' },
    { name: 'Drills', value: stats.drills.complianceRate, fill: '#10b981' },
  ]

  return (
    <div className="space-y-6">
      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Overall Compliance" 
          value={`${stats.overallCompliance.toFixed(1)}%`}
          icon={<BarChart3 className="w-6 h-6 text-blue-600" />}
          trend={stats.overallCompliance >= 90 ? 'good' : 'bad'}
        />
        <MetricCard 
          title="Pending Tasks" 
          value={stats.maintenance.pending.toString()}
          icon={<Clock className="w-6 h-6 text-orange-500" />}
        />
        <MetricCard 
          title="Overdue Tasks" 
          value={stats.maintenance.overdue.toString()}
          icon={<AlertTriangle className="w-6 h-6 text-red-500" />}
          trend={stats.maintenance.overdue > 0 ? 'bad' : 'good'}
        />
        <MetricCard 
          title="Missed Drills" 
          value={stats.drills.missed.toString()}
          icon={<AlertTriangle className="w-6 h-6 text-red-500" />}
          trend={stats.drills.missed > 0 ? 'bad' : 'good'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Current Month Compliance</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip cursor={{fill: 'transparent'}} formatter={(val) => [`${Number(val).toFixed(1)}%`, 'Compliance']} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Activity Summary</h3>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-600">Maintenance Completion</span>
                <span className="text-sm font-bold text-slate-900">{stats.maintenance.completed} / {stats.maintenance.total}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${stats.maintenance.complianceRate}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-600">Drill Participation</span>
                <span className="text-sm font-bold text-slate-900">{stats.drills.completed} / {stats.drills.totalAssigned}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${stats.drills.complianceRate}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fleet Overview (Admin only) */}
      {user?.role === 'ADMIN' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800">Fleet Overview</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-4 font-medium">Ship Name</th>
                  <th className="px-6 py-4 font-medium text-center">Maintenance</th>
                  <th className="px-6 py-4 font-medium text-center">Drills</th>
                  <th className="px-6 py-4 font-medium text-center">Overall</th>
                  <th className="px-6 py-4 font-medium text-center">Risks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stats.ships.map((ship: any) => (
                  <tr key={ship.shipId} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center">
                      <ShipIcon className="w-4 h-4 mr-2 text-slate-400" />
                      {ship.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        ship.maintenanceCompliance >= 90 ? 'bg-green-100 text-green-800' : 
                        ship.maintenanceCompliance >= 70 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {ship.maintenanceCompliance.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        ship.drillCompliance >= 90 ? 'bg-green-100 text-green-800' : 
                        ship.drillCompliance >= 70 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {ship.drillCompliance.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center font-bold">
                      {ship.overallCompliance.toFixed(1)}%
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center space-x-2">
                        {ship.overdueTasks > 0 && (
                          <span title={`${ship.overdueTasks} Overdue Tasks`} className="text-red-500 font-bold bg-red-50 px-2 py-1 rounded text-xs">
                            {ship.overdueTasks} Tsk
                          </span>
                        )}
                        {ship.missedAssignments > 0 && (
                          <span title={`${ship.missedAssignments} Missed Drills`} className="text-red-500 font-bold bg-red-50 px-2 py-1 rounded text-xs">
                            {ship.missedAssignments} Drl
                          </span>
                        )}
                        {ship.overdueTasks === 0 && ship.missedAssignments === 0 && (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function MetricCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend?: 'good' | 'bad' }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center">
      <div className={`p-3 rounded-lg ${
        trend === 'bad' ? 'bg-red-50' : trend === 'good' ? 'bg-green-50' : 'bg-blue-50'
      }`}>
        {icon}
      </div>
      <div className="ml-5">
        <h4 className="text-sm font-medium text-slate-500 mb-1">{title}</h4>
        <p className={`text-2xl font-bold ${
          trend === 'bad' ? 'text-red-600' : 'text-slate-900'
        }`}>{value}</p>
      </div>
    </div>
  )
}
