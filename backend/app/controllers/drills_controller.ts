import type { HttpContext } from '@adonisjs/core/http'
import Drill from '#models/drill'
import DrillAssignment from '#models/drill_assignment'
import DrillAttendance from '#models/drill_attendance'
import { DateTime } from 'luxon'

export default class DrillsController {
  async index({ request, auth }: HttpContext) {
    const user = auth.user!
    const { shipId } = request.qs()

    const query = Drill.query()
      .preload('creator')
      .preload('assignments', (assignmentQuery) => {
        assignmentQuery.preload('ship')
        assignmentQuery.preload('attendances', (attQuery) => attQuery.preload('user'))
      })

    const drills = await query.orderBy('scheduled_date', 'asc')

    // Filter assignments if CREW
    if (user.role === 'CREW') {
      const filtered = drills.filter((drill) => 
        drill.assignments.some(a => a.shipId === user.shipId)
      )
      return filtered
    }

    return drills
  }

  async store({ request, auth, response }: HttpContext) {
    const user = auth.user!
    if (user.role !== 'ADMIN') {
      return response.forbidden({ message: 'Only admins can schedule drills' })
    }

    const { title, description, scheduledDate, shipIds } = request.only(['title', 'description', 'scheduledDate', 'shipIds'])
    
    const drill = await Drill.create({
      title,
      description,
      scheduledDate,
      createdBy: user.id,
    })

    if (shipIds && Array.isArray(shipIds)) {
      for (const shipId of shipIds) {
        await DrillAssignment.create({
          drillId: drill.id,
          shipId: shipId,
          status: 'PENDING'
        })
      }
    }

    await drill.load('assignments')
    return response.created(drill)
  }

  async markAttendance({ request, params, auth, response }: HttpContext) {
    const user = auth.user!
    if (user.role !== 'CREW') {
      return response.forbidden({ message: 'Only crew can mark attendance' })
    }

    const drillId = params.id
    
    // Find assignment for this user's ship
    const assignment = await DrillAssignment.query()
      .where('drill_id', drillId)
      .where('ship_id', user.shipId!)
      .first()

    if (!assignment) {
      return response.notFound({ message: 'Drill not assigned to your ship' })
    }

    // Check if attendance already exists
    let attendance = await DrillAttendance.query()
      .where('drill_assignment_id', assignment.id)
      .where('user_id', user.id)
      .first()

    if (!attendance) {
      attendance = await DrillAttendance.create({
        drillAssignmentId: assignment.id,
        userId: user.id,
        attended: true,
        markedAt: DateTime.now()
      })
    } else {
      attendance.attended = true
      attendance.markedAt = DateTime.now()
      await attendance.save()
    }

    if (assignment.status !== 'COMPLETED') {
      assignment.status = 'COMPLETED'
      await assignment.save()
    }

    return attendance
  }
}