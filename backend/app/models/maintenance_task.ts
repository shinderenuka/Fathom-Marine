import { MaintenanceTaskSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Ship from './ship.js'
import User from './user.js'
import TaskComment from './task_comment.js'

export default class MaintenanceTask extends MaintenanceTaskSchema {
  @belongsTo(() => Ship)
  declare ship: BelongsTo<typeof Ship>

  @belongsTo(() => User, { foreignKey: 'assignedTo' })
  declare assignee: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'createdBy' })
  declare creator: BelongsTo<typeof User>

  @hasMany(() => TaskComment, { foreignKey: 'taskId' })
  declare comments: HasMany<typeof TaskComment>
}