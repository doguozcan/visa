<script setup lang="ts">
import { computed } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { useColorMode } from '@vueuse/core'

useColorMode()

const page = usePage()
const isServerError = computed(() => page.component === 'errors/server_error')

function reload() {
  window.location.reload()
}
</script>

<template>
  <main class="flex min-h-svh flex-col items-center justify-center gap-2 text-center">
    <slot />

    <div class="flex gap-2">
      <Button v-if="isServerError" variant="outline" @click="reload">Try again</Button>

      <Button as-child>
        <Link route="home">Go to home page</Link>
      </Button>
    </div>
  </main>
</template>
