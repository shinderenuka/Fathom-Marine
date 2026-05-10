import { DrillAttendanceSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import DrillAssignment from './drill_assignment.js'
import User from './user.js'

export default class DrillAttendance extends DrillAttendanceSchema {
  @belongsTo(() => DrillAssignment)
  declare drillAssignment: BelongsTo<typeof DrillAssignment>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}