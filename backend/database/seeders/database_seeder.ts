import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Ship from '#models/ship'

export default class extends BaseSeeder {
  async run() {
    const ship1 = await Ship.create({
      name: 'HMS Vanguard',
      imoNumber: 'IMO1234567',
    })

    const ship2 = await Ship.create({
      name: 'SS Voyager',
      imoNumber: 'IMO7654321',
    })

    await User.create({
      fullName: 'System Admin',
      email: 'admin@maritime.com',
      password: 'password123',
      role: 'ADMIN',
    })

    await User.create({
      fullName: 'John Doe',
      email: 'john.doe@crew.com',
      password: 'password123',
      role: 'CREW',
      shipId: ship1.id,
    })

    await User.create({
      fullName: 'Jane Smith',
      email: 'jane.smith@crew.com',
      password: 'password123',
      role: 'CREW',
      shipId: ship1.id,
    })

    await User.create({
      fullName: 'Mike Johnson',
      email: 'mike.j@crew.com',
      password: 'password123',
      role: 'CREW',
      shipId: ship2.id,
    })
  }
}