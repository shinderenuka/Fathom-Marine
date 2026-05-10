import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Ship from './ship.js'
import MaintenanceTask from './maintenance_task.js'
import DrillAttendance from './drill_attendance.js'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  static accessTokens = DbAccessTokensProvider.forModel(User)
  declare currentAccessToken?: AccessToken

  @belongsTo(() => Ship)
  declare ship: BelongsTo<typeof Ship>

  @hasMany(() => MaintenanceTask, { foreignKey: 'assignedTo' })
  declare assignedTasks: HasMany<typeof MaintenanceTask>

  @hasMany(() => DrillAttendance)
  declare drillAttendances: HasMany<typeof DrillAttendance>

  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
