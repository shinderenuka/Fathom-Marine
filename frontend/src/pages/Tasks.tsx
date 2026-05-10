import { useState, useEffect } from 'react'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'
import { format } from 'date-fns'
import { Plus, MessageSquare, Clock, CheckCircle2, AlertCircle, Ship as ShipIcon } from 'lucide-react'

export default function Tasks() {
  const user = useAuthStore((state) => state.user)
  const [tasks, setTasks] = useState<any[]>([])
  const [ships, setShips] = useState<any[]>([])
  const [crew, setCrew] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState('')
  const [shipFilter, setShipFilter] = useState('')
  
  // Form State
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [assignedTo, setAssignedTo] = useState('')
  const [selectedShipId, setSelectedShipId] = useState('')

  useEffect(() => {
    fetchTasks()
    if (user?.role === 'ADMIN') {
      fetchShips()
      // We'll just fetch all tasks and extract crew or use a separate endpoint.
      // For simplicity, we just type in crew ID or leave unassigned.
    }
  }, [statusFilter, shipFilter])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (statusFilter) params.append('status', statusFilter)
      if (shipFilter) params.append('shipId', shipFilter)
      
      const res = await api.get(`/tasks?${params.toString()}`)
      setTasks(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchShips = async () => {
    // Basic ships endpoint, assume we added it or we just use dashboard stats ships
    try {
      const res = await api.get('/dashboard/stats')
      setShips(res.data.ships)
    } catch (e) {}
  }

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/tasks', {
        title,
        description,
        dueDate,
        shipId: Number(selectedShipId),
        assignedTo: assignedTo ? Number(assignedTo) : null
      })
      setShowCreateModal(false)
      fetchTasks()
    } catch (err) {
      alert('Failed to create task')
    }
  }

  const updateStatus = async (taskId: number, status: string) => {
    try {
      await api.patch(`/tasks/${taskId}`, { status })
      fetchTasks()
    } catch (err) {
      alert('Failed to update status')
    }
  }

  const getStatusBadge = (status: string, date: string) => {
    const isOverdue = new Date(date) < new Date() && status !== 'COMPLETED'
    
    if (status === 'COMPLETED') {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</span>
    }
    if (isOverdue) {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><AlertCircle className="w-3 h-3 mr-1" /> Overdue</span>
    }
    if (status === 'IN_PROGRESS') {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><Clock className="w-3 h-3 mr-1" /> In Progress</span>
    }
    return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">Pending</span>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-4">
          <select 
            className="border-slate-300 rounded-md text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
          
          {user?.role === 'ADMIN' && (
            <select 
              className="border-slate-300 rounded-md text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3"
              value={shipFilter}
              onChange={(e) => setShipFilter(e.target.value)}
            >
              <option value="">All Ships</option>
              {ships.map((s) => (
                <option key={s.shipId} value={s.shipId}>{s.name}</option>
              ))}
            </select>
          )}
        </div>

        {user?.role === 'ADMIN' && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </button>
        )}
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="p-12 text-center text-slate-500 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-slate-300 mb-3" />
            <p className="text-lg font-medium text-slate-900">No tasks found</p>
            <p>You're all caught up on maintenance.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {tasks.map((task) => (
              <li key={task.id} className="p-6 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-1">
                      <h4 className="text-lg font-medium text-slate-900 truncate">{task.title}</h4>
                      {getStatusBadge(task.status, task.dueDate)}
                    </div>
                    <p className="text-sm text-slate-500 mb-3 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center text-sm text-slate-500 space-x-4">
                      {user?.role === 'ADMIN' && (
                        <div className="flex items-center text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded">
                          <ShipIcon className="w-3.5 h-3.5 mr-1.5" />
                          {task.ship?.name}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-slate-400" />
                        <span className={new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED' ? 'text-red-600 font-semibold' : ''}>
                          Due {format(new Date(task.dueDate), 'MMM d, yyyy')}
                        </span>
                      </div>
                      {task.assignee && (
                        <div className="flex items-center">
                          <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold mr-1.5">
                            {task.assignee.fullName.charAt(0)}
                          </div>
                          {task.assignee.fullName}
                        </div>
                      )}
                      <div className="flex items-center">
                        <MessageSquare className="flex-shrink-0 mr-1.5 h-4 w-4 text-slate-400" />
                        0 comments
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-6 flex items-center space-x-3">
                    <select
                      value={task.status}
                      onChange={(e) => updateStatus(task.id, e.target.value)}
                      className="text-sm border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                      disabled={user?.role === 'CREW' && task.shipId !== user?.shipId}
                    >
                      <option value="PENDING">Pending</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-slate-500/75 transition-opacity" onClick={() => setShowCreateModal(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            <div className="relative z-10 inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <form onSubmit={handleCreateTask}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-slate-900 mb-4">Create Maintenance Task</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Title</label>
                      <input type="text" required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Description</label>
                      <textarea required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Due Date</label>
                      <input type="datetime-local" required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Ship</label>
                      <select required className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" value={selectedShipId} onChange={(e) => setSelectedShipId(e.target.value)}>
                        <option value="">Select a ship</option>
                        {ships.map(s => <option key={s.shipId} value={s.shipId}>{s.name}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm">Create</button>
                  <button type="button" onClick={() => setShowCreateModal(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
