import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')
const MaintenanceTasksController = () => import('#controllers/maintenance_tasks_controller')
const DrillsController = () => import('#controllers/drills_controller')
const DashboardController = () => import('#controllers/dashboard_controller')

router.get('/', () => {
  return { hello: 'world' }
})

router.group(() => {
  // Auth
  router.group(() => {
    router.post('login', [AuthController, 'login'])
    router.get('me', [AuthController, 'me']).use(middleware.auth())
    router.post('logout', [AuthController, 'logout']).use(middleware.auth())
  }).prefix('auth')

  // Dashboard
  router.get('dashboard/stats', [DashboardController, 'stats']).use(middleware.auth())

  // Maintenance Tasks
  router.group(() => {
    router.get('/', [MaintenanceTasksController, 'index'])
    router.post('/', [MaintenanceTasksController, 'store'])
    router.patch('/:id', [MaintenanceTasksController, 'update'])
    router.post('/:id/comments', [MaintenanceTasksController, 'addComment'])
    router.get('/:id/comments', [MaintenanceTasksController, 'getComments'])
  }).prefix('tasks').use(middleware.auth())

  // Drills
  router.group(() => {
    router.get('/', [DrillsController, 'index'])
    router.post('/', [DrillsController, 'store'])
    router.post('/:id/attendance', [DrillsController, 'markAttendance'])
  }).prefix('drills').use(middleware.auth())

}).prefix('api')
