<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Layers, Paintbrush, Server, Zap } from '@lucide/vue'

import AppLayout from '~/layouts/app.vue'
import GitHubIcon from '~/components/icons/GitHub.vue'

defineOptions({
  layout: AppLayout,
})

const year = new Date().getFullYear()

const stack = [
  {
    name: 'Vue',
    icon: Zap,
    description: 'Approachable, performant and versatile UI framework.',
  },
  {
    name: 'Inertia',
    icon: Layers,
    description: 'Modern monolith SPAs with server-side routing.',
  },
  {
    name: 'Shadcn',
    icon: Paintbrush,
    description: 'Beautiful, accessible and customizable components.',
  },
  {
    name: 'Adonis',
    icon: Server,
    description: 'Backend-first, batteries-included, type-safe framework.',
  },
]
</script>

<template>
  <Head title="Home" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-12 py-12">
    <section class="flex flex-col items-center text-center gap-6">
      <Badge variant="secondary">Starter kit</Badge>

      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">Build faster with VISA</h1>

      <p class="max-w-xl text-lg text-muted-foreground">A modern full-stack starter.</p>
    </section>

    <Separator />

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card v-for="item in stack" :key="item.name">
        <CardHeader>
          <div class="flex items-center justify-between">
            <component :is="item.icon" class="size-5 text-muted-foreground" />
            <span class="text-2xl font-bold italic text-muted-foreground">{{ item.name[0] }}</span>
          </div>
          <CardTitle>{{ item.name }}</CardTitle>
          <CardDescription>{{ item.description }}</CardDescription>
        </CardHeader>
      </Card>
    </section>

    <Separator />

    <footer
      class="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground"
    >
      <div class="flex items-center gap-2">
        <Award class="size-3" />
        <span>© {{ year }} VISA</span>
      </div>

      <Button as-child variant="ghost" size="sm">
        <a href="https://github.com/doguozcan/visa" target="_blank" rel="noopener noreferrer">
          <GitHubIcon />
          View the source code
        </a>
      </Button>
    </footer>
  </div>
</template>
