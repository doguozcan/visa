import AppLayout from './app.vue'
import ErrorLayout from './error.vue'

export function resolveLayout(name: string) {
  if (name.startsWith('errors/')) {
    return ErrorLayout
  }

  return AppLayout
}
