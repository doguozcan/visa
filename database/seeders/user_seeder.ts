import { UserFactory } from '#database/factories/user_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    await UserFactory.merge({
      fullName: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password',
    }).create()
  }
}
