import User from '#models/user'
import { signInValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  async create({ inertia }: HttpContext) {
    return inertia.render('auth/SignIn', {})
  }

  async store({ request, auth, response, session }: HttpContext) {
    const { email, password, rememberMe } = await request.validateUsing(signInValidator)

    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user, !!rememberMe)

    session.flash('success', "You've signed in successfully!")

    return response.redirect().toIntendedRoute('home')
  }

  async destroy({ auth, response, session, inertia }: HttpContext) {
    await auth.use('web').logout()

    inertia.clearHistory()

    session.flash('success', "You've signed out successfully!")

    return response.redirect().toRoute('home')
  }
}
