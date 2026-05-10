import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'maintenance_tasks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('ship_id').unsigned().references('id').inTable('ships').onDelete('CASCADE').notNullable()
      table.string('title').notNullable()
      table.text('description').nullable()
      table.integer('assigned_to').unsigned().references('id').inTable('users').onDelete('SET NULL').nullable()
      table.enum('status', ['PENDING', 'IN_PROGRESS', 'COMPLETED']).defaultTo('PENDING')
      table.datetime('due_date').notNullable()
      table.integer('created_by').unsigned().references('id').inTable('users').onDelete('CASCADE').notNullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}