import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'dashboard.stats': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.index': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.store': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'maintenance_tasks.add_comment': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'maintenance_tasks.get_comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'drills.index': { paramsTuple?: []; params?: {} }
    'drills.store': { paramsTuple?: []; params?: {} }
    'drills.mark_attendance': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'dashboard.stats': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.index': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.get_comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'drills.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'dashboard.stats': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.index': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.get_comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'drills.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.store': { paramsTuple?: []; params?: {} }
    'maintenance_tasks.add_comment': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'drills.store': { paramsTuple?: []; params?: {} }
    'drills.mark_attendance': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'maintenance_tasks.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}