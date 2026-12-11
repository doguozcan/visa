import AppLayout from './App.vue'
import ErrorLayout from './Error.vue'

export function resolveLayout(name: string) {
  if (name.startsWith('errors/')) {
    return ErrorLayout
  }

  return AppLayout
}
