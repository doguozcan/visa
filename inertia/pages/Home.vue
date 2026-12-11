<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Layers, Paintbrush, Server, Zap } from '@lucide/vue'

const year = new Date().getFullYear()

const stack = [
  {
    name: 'Vue',
    icon: Zap,
    description:
      'An approachable, performant, and versatile framework for building reactive user interfaces.',
  },
  {
    name: 'Inertia',
    icon: Layers,
    description:
      'A seamless bridge between Adonis and Vue, enabling SPA experiences with server-side routing.',
  },
  {
    name: 'Shadcn',
    icon: Paintbrush,
    description:
      'A collection of beautifully designed, accessible, and customizable UI components.',
  },
  {
    name: 'Adonis',
    icon: Server,
    description:
      'A backend-first, batteries-included, type-safe framework for building robust server-side applications.',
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
      <span>© {{ year }} VISA</span>

      <Button as-child variant="ghost" size="sm">
        <a href="https://github.com/doguozcan/visa" target="_blank" rel="noopener noreferrer">
          <GitHub />
          View the source code
        </a>
      </Button>
    </footer>
  </div>
</template>
