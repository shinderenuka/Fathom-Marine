import type { HttpContext } from '@adonisjs/core/http'
import MaintenanceTask from '#models/maintenance_task'
import DrillAssignment from '#models/drill_assignment'
import Ship from '#models/ship'
import { DateTime } from 'luxon'

export default class DashboardController {
  async stats({ auth, response }: HttpContext) {
    const user = auth.user!
    
    const startOfMonth = DateTime.now().startOf('month').toSQL()
    const endOfMonth = DateTime.now().endOf('month').toSQL()

    let shipQuery = Ship.query()
    if (user.role === 'CREW') {
      shipQuery = shipQuery.where('id', user.shipId!)
    }

    const ships = await shipQuery

    let stats = {
      maintenance: {
        total: 0,
        completed: 0,
        pending: 0,
        overdue: 0,
        complianceRate: 0
      },
      drills: {
        totalAssigned: 0,
        completed: 0,
        missed: 0,
        complianceRate: 0
      },
      overallCompliance: 0,
      ships: [] as any[]
    }

    for (const ship of ships) {
      // 1. Maintenance
      const tasks = await MaintenanceTask.query().where('ship_id', ship.id)

      const activeTasks = tasks.filter(t => {
        const isThisMonth = t.dueDate >= DateTime.now().startOf('month') && t.dueDate <= DateTime.now().endOf('month')
        const isOverduePast = t.status !== 'COMPLETED' && t.dueDate < DateTime.now().startOf('month')
        return isThisMonth || isOverduePast
      })

      const totalTasks = activeTasks.length
      const completedTasks = activeTasks.filter(t => t.status === 'COMPLETED').length
      const pendingTasks = activeTasks.filter(t => t.status === 'PENDING' || t.status === 'IN_PROGRESS').length
      const overdueTasks = activeTasks.filter(t => t.status !== 'COMPLETED' && t.dueDate < DateTime.now()).length

      stats.maintenance.total += totalTasks
      stats.maintenance.completed += completedTasks
      stats.maintenance.pending += pendingTasks
      stats.maintenance.overdue += overdueTasks

      // 2. Drills
      const assignments = await DrillAssignment.query()
        .where('ship_id', ship.id)
        .preload('drill')
        .preload('attendances')

      const activeAssignments = assignments.filter((a) => {
        const isThisMonth = a.drill.scheduledDate >= DateTime.now().startOf('month') && a.drill.scheduledDate <= DateTime.now().endOf('month')
        const isMissedPast = a.status !== 'COMPLETED' && a.drill.scheduledDate < DateTime.now().startOf('month')
        return isThisMonth || isMissedPast
      })

      const totalAssignments = activeAssignments.length
      const completedAssignments = activeAssignments.filter(a => a.status === 'COMPLETED').length
      const missedAssignments = activeAssignments.filter(a => a.status !== 'COMPLETED' && a.drill.scheduledDate < DateTime.now()).length

      stats.drills.totalAssigned += totalAssignments
      stats.drills.completed += completedAssignments
      stats.drills.missed += missedAssignments

      const shipMaintenanceCompliance = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 100
      const shipDrillCompliance = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 100 : 100
      const shipOverallCompliance = (shipMaintenanceCompliance + shipDrillCompliance) / 2

      stats.ships.push({
        shipId: ship.id,
        name: ship.name,
        maintenanceCompliance: shipMaintenanceCompliance,
        drillCompliance: shipDrillCompliance,
        overallCompliance: shipOverallCompliance,
        overdueTasks,
        missedAssignments
      })
    }

    stats.maintenance.complianceRate = stats.maintenance.total > 0 
      ? (stats.maintenance.completed / stats.maintenance.total) * 100 
      : 100

    stats.drills.complianceRate = stats.drills.totalAssigned > 0
      ? (stats.drills.completed / stats.drills.totalAssigned) * 100
      : 100

    stats.overallCompliance = (stats.maintenance.complianceRate + stats.drills.complianceRate) / 2

    return response.ok(stats)
  }
}