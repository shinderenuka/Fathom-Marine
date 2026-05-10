/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/auth/login',
    tokens: [{"old":"/api/auth/login","type":0,"val":"api","end":""},{"old":"/api/auth/login","type":0,"val":"auth","end":""},{"old":"/api/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/auth/me',
    tokens: [{"old":"/api/auth/me","type":0,"val":"api","end":""},{"old":"/api/auth/me","type":0,"val":"auth","end":""},{"old":"/api/auth/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['auth.me']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/auth/logout',
    tokens: [{"old":"/api/auth/logout","type":0,"val":"api","end":""},{"old":"/api/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'dashboard.stats': {
    methods: ["GET","HEAD"],
    pattern: '/api/dashboard/stats',
    tokens: [{"old":"/api/dashboard/stats","type":0,"val":"api","end":""},{"old":"/api/dashboard/stats","type":0,"val":"dashboard","end":""},{"old":"/api/dashboard/stats","type":0,"val":"stats","end":""}],
    types: placeholder as Registry['dashboard.stats']['types'],
  },
  'maintenance_tasks.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/tasks',
    tokens: [{"old":"/api/tasks","type":0,"val":"api","end":""},{"old":"/api/tasks","type":0,"val":"tasks","end":""}],
    types: placeholder as Registry['maintenance_tasks.index']['types'],
  },
  'maintenance_tasks.store': {
    methods: ["POST"],
    pattern: '/api/tasks',
    tokens: [{"old":"/api/tasks","type":0,"val":"api","end":""},{"old":"/api/tasks","type":0,"val":"tasks","end":""}],
    types: placeholder as Registry['maintenance_tasks.store']['types'],
  },
  'maintenance_tasks.update': {
    methods: ["PATCH"],
    pattern: '/api/tasks/:id',
    tokens: [{"old":"/api/tasks/:id","type":0,"val":"api","end":""},{"old":"/api/tasks/:id","type":0,"val":"tasks","end":""},{"old":"/api/tasks/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['maintenance_tasks.update']['types'],
  },
  'maintenance_tasks.add_comment': {
    methods: ["POST"],
    pattern: '/api/tasks/:id/comments',
    tokens: [{"old":"/api/tasks/:id/comments","type":0,"val":"api","end":""},{"old":"/api/tasks/:id/comments","type":0,"val":"tasks","end":""},{"old":"/api/tasks/:id/comments","type":1,"val":"id","end":""},{"old":"/api/tasks/:id/comments","type":0,"val":"comments","end":""}],
    types: placeholder as Registry['maintenance_tasks.add_comment']['types'],
  },
  'maintenance_tasks.get_comments': {
    methods: ["GET","HEAD"],
    pattern: '/api/tasks/:id/comments',
    tokens: [{"old":"/api/tasks/:id/comments","type":0,"val":"api","end":""},{"old":"/api/tasks/:id/comments","type":0,"val":"tasks","end":""},{"old":"/api/tasks/:id/comments","type":1,"val":"id","end":""},{"old":"/api/tasks/:id/comments","type":0,"val":"comments","end":""}],
    types: placeholder as Registry['maintenance_tasks.get_comments']['types'],
  },
  'drills.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/drills',
    tokens: [{"old":"/api/drills","type":0,"val":"api","end":""},{"old":"/api/drills","type":0,"val":"drills","end":""}],
    types: placeholder as Registry['drills.index']['types'],
  },
  'drills.store': {
    methods: ["POST"],
    pattern: '/api/drills',
    tokens: [{"old":"/api/drills","type":0,"val":"api","end":""},{"old":"/api/drills","type":0,"val":"drills","end":""}],
    types: placeholder as Registry['drills.store']['types'],
  },
  'drills.mark_attendance': {
    methods: ["POST"],
    pattern: '/api/drills/:id/attendance',
    tokens: [{"old":"/api/drills/:id/attendance","type":0,"val":"api","end":""},{"old":"/api/drills/:id/attendance","type":0,"val":"drills","end":""},{"old":"/api/drills/:id/attendance","type":1,"val":"id","end":""},{"old":"/api/drills/:id/attendance","type":0,"val":"attendance","end":""}],
    types: placeholder as Registry['drills.mark_attendance']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
