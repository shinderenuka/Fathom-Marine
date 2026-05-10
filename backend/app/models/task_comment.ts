import { TaskCommentSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import MaintenanceTask from './maintenance_task.js'
import User from './user.js'

export default class TaskComment extends TaskCommentSchema {
  @belongsTo(() => MaintenanceTask, { foreignKey: 'taskId' })
  declare task: BelongsTo<typeof MaintenanceTask>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}