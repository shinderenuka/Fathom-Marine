import { ShipSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import MaintenanceTask from './maintenance_task.js'
import DrillAssignment from './drill_assignment.js'

export default class Ship extends ShipSchema {
  @hasMany(() => User)
  declare crew: HasMany<typeof User>

  @hasMany(() => MaintenanceTask)
  declare maintenanceTasks: HasMany<typeof MaintenanceTask>

  @hasMany(() => DrillAssignment)
  declare drillAssignments: HasMany<typeof DrillAssignment>
}