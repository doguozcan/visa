<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import { Braces, CalendarDays, Database, Globe, Mail, PanelsTopLeft, Route } from '@lucide/vue'
import { computed } from 'vue'
import AppLayout from '~/layouts/app.vue'

defineOptions({
  layout: AppLayout,
})

const page = usePage()
const user = computed(() => page.props.user!)

const memberSince = computed(() =>
  new Date(user.value.createdAt!).toLocaleDateString(undefined, { dateStyle: 'full' })
)

const stats = computed(() => [
  { title: 'Email', value: user.value.email, icon: Mail },
  { title: 'Member since', value: memberSince.value, icon: CalendarDays },
])

const steps = [
  {
    title: 'Generate a model, migration and controller!',
    description: 'Creates the Post model, its migration and a PostsController in one go.',
    code: 'node ace make:model Post -mc',
    icon: Database,
  },
  {
    title: 'Register the routes!',
    description: 'Point URLs to the controller actions in start/routes.ts.',
    code: "router.get('/posts', [controllers.Posts, 'index'])",
    icon: Route,
  },
  {
    title: 'Add a transformer!',
    description:
      'Define a PostTransformer to pick the serialized fields, so the same types are available on the frontend.',
    code: 'node ace make:transformer post',
    icon: Braces,
  },
  {
    title: 'Create an Inertia page!',
    description:
      'Scaffolds a Vue page in inertia/pages to render your data with shadcn components.',
    code: 'node ace make:page post',
    icon: PanelsTopLeft,
  },
  {
    title: 'See it in the browser!',
    description: 'Start the dev server with npm run dev and open your new page.',
    code: 'http://localhost:3333',
    icon: Globe,
  },
]
</script>

<template>
  <Head title="Dashboard" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <div class="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>{{ user.initials }}</AvatarFallback>
      </Avatar>

      <div>
        <h1 class="text-2xl font-bold tracking-tight">Welcome back, {{ user.fullName }}!</h1>
        <p class="text-muted-foreground">Here's an overview of your account.</p>
      </div>
    </div>

    <Separator />

    <div class="grid gap-4 md:grid-cols-2">
      <Card v-for="stat in stats" :key="stat.title">
        <CardHeader>
          <CardDescription class="flex items-center gap-2">
            <component :is="stat.icon" class="size-4" />
            {{ stat.title }}
          </CardDescription>
          <CardTitle class="text-lg">{{ stat.value }}</CardTitle>
        </CardHeader>
      </Card>
    </div>

    <Separator />

    <Card>
      <CardHeader>
        <CardTitle>Getting started</CardTitle>
        <CardDescription>Next steps to build on top of this starter kit.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4 text-sm">
        <template v-for="(step, index) in steps" :key="step.title">
          <Separator v-if="index > 0" />
          <div class="flex gap-4">
            <div
              class="flex size-8 items-center justify-center rounded-lg border bg-muted text-muted-foreground"
            >
              <component :is="step.icon" class="size-4" />
            </div>
            <div class="flex flex-col gap-2 min-w-0">
              <div class="flex items-center gap-2">
                <Badge variant="outline">Step {{ index + 1 }}</Badge>
                <p class="font-medium text-lg tracking-tight">{{ step.title }}</p>
              </div>
              <p class="text-muted-foreground tracking-tight">{{ step.description }}</p>
              <code class="w-fit max-w-full rounded-md bg-muted px-2 py-1 text-xs">
                {{ step.code }}
              </code>
            </div>
          </div>
        </template>
      </CardContent>
    </Card>
  </div>
</template>
