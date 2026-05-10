/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    me: typeof routes['auth.me']
    logout: typeof routes['auth.logout']
  }
  dashboard: {
    stats: typeof routes['dashboard.stats']
  }
  maintenanceTasks: {
    index: typeof routes['maintenance_tasks.index']
    store: typeof routes['maintenance_tasks.store']
    update: typeof routes['maintenance_tasks.update']
    addComment: typeof routes['maintenance_tasks.add_comment']
    getComments: typeof routes['maintenance_tasks.get_comments']
  }
  drills: {
    index: typeof routes['drills.index']
    store: typeof routes['drills.store']
    markAttendance: typeof routes['drills.mark_attendance']
  }
}
