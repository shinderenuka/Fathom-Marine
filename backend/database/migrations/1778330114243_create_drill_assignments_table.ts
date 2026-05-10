import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'drill_assignments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('drill_id').unsigned().references('id').inTable('drills').onDelete('CASCADE').notNullable()
      table.integer('ship_id').unsigned().references('id').inTable('ships').onDelete('CASCADE').notNullable()
      table.enum('status', ['PENDING', 'COMPLETED', 'MISSED']).defaultTo('PENDING')
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}