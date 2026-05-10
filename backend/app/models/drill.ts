import { DrillSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import DrillAssignment from './drill_assignment.js'

export default class Drill extends DrillSchema {
  @belongsTo(() => User, { foreignKey: 'createdBy' })
  declare creator: BelongsTo<typeof User>

  @hasMany(() => DrillAssignment)
  declare assignments: HasMany<typeof DrillAssignment>
}