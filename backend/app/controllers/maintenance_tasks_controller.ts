import type { HttpContext } from '@adonisjs/core/http'
import MaintenanceTask from '#models/maintenance_task'
import TaskComment from '#models/task_comment'

export default class MaintenanceTasksController {
  async index({ request, auth }: HttpContext) {
    const user = auth.user!
    const { shipId, status } = request.qs()

    const query = MaintenanceTask.query()
      .preload('ship')
      .preload('assignee')
      .preload('creator')

    if (user.role === 'CREW') {
      // Crew can only see tasks for their ship
      query.where('ship_id', user.shipId!)
    } else if (shipId) {
      // Admins can filter by ship
      query.where('ship_id', shipId)
    }

    if (status) {
      query.where('status', status)
    }

    const tasks = await query.orderBy('due_date', 'asc')
    return tasks
  }

  async store({ request, auth, response }: HttpContext) {
    const user = auth.user!
    if (user.role !== 'ADMIN') {
      return response.forbidden({ message: 'Only admins can create tasks' })
    }

    const data = request.only(['title', 'description', 'shipId', 'assignedTo', 'dueDate'])
    const task = await MaintenanceTask.create({
      title: data.title,
      description: data.description,
      shipId: data.shipId,
      assignedTo: data.assignedTo,
      dueDate: data.dueDate,
      createdBy: user.id,
      status: 'PENDING',
    })

    return response.created(task)
  }

  async update({ request, params, auth, response }: HttpContext) {
    const user = auth.user!
    const task = await MaintenanceTask.find(params.id)
    if (!task) {
      return response.notFound({ message: 'Task not found' })
    }

    if (user.role === 'CREW' && task.shipId !== user.shipId) {
      return response.forbidden({ message: 'Cannot update tasks for other ships' })
    }

    const { status, assignedTo } = request.only(['status', 'assignedTo'])
    if (status) task.status = status
    if (assignedTo && user.role === 'ADMIN') task.assignedTo = assignedTo

    await task.save()
    return task
  }

  async addComment({ request, params, auth, response }: HttpContext) {
    const user = auth.user!
    const task = await MaintenanceTask.find(params.id)
    if (!task) {
      return response.notFound({ message: 'Task not found' })
    }

    const { comment } = request.only(['comment'])
    const taskComment = await TaskComment.create({
      taskId: task.id,
      userId: user.id,
      comment,
    })

    await taskComment.load('user')
    return response.created(taskComment)
  }

  async getComments({ params, response }: HttpContext) {
    const task = await MaintenanceTask.find(params.id)
    if (!task) {
      return response.notFound({ message: 'Task not found' })
    }

    await task.load('comments', (query) => {
      query.preload('user')
    })
    return task.comments
  }
}