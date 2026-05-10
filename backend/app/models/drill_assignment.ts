import { DrillAssignmentSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Drill from './drill.js'
import Ship from './ship.js'
import DrillAttendance from './drill_attendance.js'

export default class DrillAssignment extends DrillAssignmentSchema {
  @belongsTo(() => Drill)
  declare drill: BelongsTo<typeof Drill>

  @belongsTo(() => Ship)
  declare ship: BelongsTo<typeof Ship>

  @hasMany(() => DrillAttendance)
  declare attendances: HasMany<typeof DrillAttendance>
}