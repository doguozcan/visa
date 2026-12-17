<script setup lang="ts">
import type { Registry } from '@generated/registry/schema'
import { Link } from '@adonisjs/inertia/vue'
import { usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import { client } from '~/client'

const props = defineProps<{
  route: keyof Registry
}>()

const page = usePage()
const isCurrent = computed(() => page.url && client.current(props.route))
</script>

<template>
  <Link :route="route">
    <Button :variant="isCurrent ? 'default' : 'outline'">
      <slot />
    </Button>
  </Link>
</template>
