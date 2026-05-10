import { useState, useEffect } from 'react'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'
import { format } from 'date-fns'
import { Calendar, Plus, ShieldCheck, Ship as ShipIcon, CheckCircle2 } from 'lucide-react'

export default function Drills() {
  const user = useAuthStore((state) => state.user)
  const [drills, setDrills] = useState<any[]>([])
  const [ships, setShips] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  
  // Form State
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [scheduledDate, setScheduledDate] = useState('')
  const [selectedShips, setSelectedShips] = useState<number[]>([])

  useEffect(() => {
    fetchDrills()
    if (user?.role === 'ADMIN') {
      fetchShips()
    }
  }, [])

  const fetchDrills = async () => {
    try {
      setLoading(true)
      const res = await api.get('/drills')
      setDrills(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchShips = async () => {
    try {
      const res = await api.get('/dashboard/stats')
      setShips(res.data.ships)
    } catch (e) {}
  }

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/drills', {
        title,
        description,
        scheduledDate,
        shipIds: selectedShips
      })
      setShowScheduleModal(false)
      fetchDrills()
      // reset form
      setTitle('')
      setDescription('')
      setScheduledDate('')
      setSelectedShips([])
    } catch (err) {
      alert('Failed to schedule drill')
    }
  }

  const markAttendance = async (drillId: number) => {
    try {
      await api.post(`/drills/${drillId}/attendance`)
      fetchDrills()
    } catch (err) {
      alert('Failed to mark attendance')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-800">Safety Drills</h2>
        {user?.role === 'ADMIN' && (
          <button
            onClick={() => setShowScheduleModal(true)}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Schedule Drill
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full p-8 text-center text-slate-500">Loading drills...</div>
        ) : drills.length === 0 ? (
          <div className="col-span-full p-12 text-center text-slate-500 flex flex-col items-center bg-white rounded-xl shadow-sm border border-slate-200">
            <ShieldCheck className="w-12 h-12 text-slate-300 mb-3" />
            <p className="text-lg font-medium text-slate-900">No drills scheduled</p>
          </div>
        ) : (
          drills.map((drill) => {
            const isMissed = new Date(drill.scheduledDate) < new Date()
            
            // If crew, find our assignment
            let myAssignment = null
            let iAttended = false
            if (user?.role === 'CREW') {
              myAssignment = drill.assignments?.find((a: any) => a.shipId === user.shipId)
              if (myAssignment) {
                iAttended = myAssignment.attendances?.some((att: any) => att.userId === user.id)
              }
            }

            return (
              <div key={drill.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className={`h-2 ${isMissed ? 'bg-red-500' : 'bg-emerald-500'}`} />
                <div className="p-5 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">{drill.title}</h3>
                    {isMissed && !iAttended && <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Past Due</span>}
                  </div>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{drill.description}</p>
                  
                  <div className="flex items-center text-sm font-medium text-slate-700 mb-2">
                    <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                    {format(new Date(drill.scheduledDate), 'PPp')}
                  </div>
                  
                  {user?.role === 'ADMIN' && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Assigned Ships</p>
                      <div className="flex flex-wrap gap-2">
                        {drill.assignments?.map((a: any) => (
                          <span key={a.id} className="inline-flex items-center px-2 py-1 rounded bg-slate-100 text-xs font-medium text-slate-700">
                            <ShipIcon className="w-3 h-3 mr-1" />
                            {a.ship?.name}
                            {a.status === 'COMPLETED' && <CheckCircle2 className="w-3 h-3 ml-1 text-emerald-500" />}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {user?.role === 'CREW' && myAssignment && (
                  <div className="p-4 bg-slate-50 border-t border-slate-100">
                    {iAttended ? (
                      <div className="flex items-center justify-center text-sm font-bold text-emerald-600 bg-emerald-50 py-2 rounded-md">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Attendance Marked
                      </div>
                    ) : (
                      <button
                        onClick={() => markAttendance(drill.id)}
                        className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                      >
                        Mark Attendance
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-slate-500/75 transition-opacity" onClick={() => setShowScheduleModal(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            <div className="relative z-10 inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <form onSubmit={handleSchedule}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-slate-900 mb-4">Schedule Safety Drill</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Title</label>
                      <input type="text" required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Description</label>
                      <textarea required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Date & Time</label>
                      <input type="datetime-local" required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Assign to Ships</label>
                      <div className="space-y-2 max-h-32 overflow-y-auto border border-slate-200 rounded-md p-3">
                        {ships.map(s => (
                          <div key={s.shipId} className="flex items-center">
                            <input 
                              type="checkbox" 
                              id={`ship-${s.shipId}`}
                              className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded"
                              checked={selectedShips.includes(s.shipId)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedShips([...selectedShips, s.shipId])
                                else setSelectedShips(selectedShips.filter(id => id !== s.shipId))
                              }}
                            />
                            <label htmlFor={`ship-${s.shipId}`} className="ml-2 block text-sm text-slate-900">
                              {s.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-emerald-600 text-base font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 sm:ml-3 sm:w-auto sm:text-sm">Schedule</button>
                  <button type="button" onClick={() => setShowScheduleModal(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
