<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import { CalendarDays, Check, CircleCheck, Copy, FileCode, Mail, Terminal } from '@lucide/vue'
import { useClipboard, useLocalStorage } from '@vueuse/core'
import { computed } from 'vue'
import { gettingStartedSteps } from '~/utils/getting_started_steps'

const page = usePage()
const user = computed(() => page.props.user!)

const memberSince = computed(() =>
  new Date(user.value.createdAt!).toLocaleDateString(undefined, { dateStyle: 'long' })
)

const stats = computed(() => [
  { title: 'Email', value: user.value.email, icon: Mail },
  { title: 'Member since', value: memberSince.value, icon: CalendarDays },
])

const gettingStartedProgress = useLocalStorage<number[]>('getting-started-progress', [])
const doneCount = computed(
  () =>
    gettingStartedSteps.filter((_, index) => gettingStartedProgress.value.includes(index)).length
)

function setDone(index: number, done: boolean | 'indeterminate') {
  gettingStartedProgress.value =
    done === true
      ? [...new Set([...gettingStartedProgress.value, index])]
      : gettingStartedProgress.value.filter((item) => item !== index)
}

const { copy, copied, text: copiedText } = useClipboard({ copiedDuring: 1500 })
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
        <CardTitle>Build your first feature: Notes</CardTitle>
        <CardDescription>
          Follow these steps to add a page where signed-in users create and delete their own notes.
          Tick each step as you finish it.
        </CardDescription>
        <CardAction>
          <Badge :variant="doneCount === gettingStartedSteps.length ? 'default' : 'secondary'">
            {{ doneCount }} / {{ gettingStartedSteps.length }} done
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent class="flex flex-col gap-4 text-sm">
        <template v-for="(step, index) in gettingStartedSteps" :key="step.title">
          <Separator v-if="index > 0" />
          <div class="flex gap-4" :class="{ 'opacity-60': gettingStartedProgress.includes(index) }">
            <Checkbox
              :id="`step-${index}`"
              class="mt-1.5"
              :model-value="gettingStartedProgress.includes(index)"
              @update:model-value="setDone(index, $event)"
            />
            <div class="flex flex-col gap-2 min-w-0 flex-1">
              <label :for="`step-${index}`" class="flex items-center gap-2 cursor-pointer">
                <Badge variant="outline">Step {{ index + 1 }}</Badge>
                <span class="font-medium text-lg tracking-tight">{{ step.title }}</span>
              </label>
              <p class="text-muted-foreground tracking-tight">{{ step.description }}</p>

              <div v-if="step.command" class="flex items-center gap-2">
                <Terminal class="size-4 shrink-0 text-muted-foreground" />
                <code class="rounded-md bg-muted px-2 py-1 text-xs">{{ step.command }}</code>
                <Button
                  variant="ghost"
                  size="icon"
                  class="size-7"
                  aria-label="Copy command"
                  @click="copy(step.command)"
                >
                  <Check v-if="copied && copiedText === step.command" />
                  <Copy v-else />
                </Button>
              </div>

              <div v-if="step.code" class="rounded-md border overflow-hidden">
                <div class="flex items-center justify-between gap-2 border-b bg-muted px-3 py-1">
                  <span class="flex items-center gap-2 text-xs text-muted-foreground min-w-0">
                    <FileCode class="size-3.5 shrink-0" />
                    <span class="truncate">{{ step.file }}</span>
                  </span>
                  <Button variant="ghost" size="sm" class="h-7" @click="copy(step.code)">
                    <Check v-if="copied && copiedText === step.code" />
                    <Copy v-else />
                    {{ copied && copiedText === step.code ? 'Copied' : 'Copy' }}
                  </Button>
                </div>
                <pre
                  class="max-h-96 overflow-auto p-3 text-xs leading-relaxed"
                ><code>{{ step.code }}</code></pre>
              </div>

              <p v-if="step.result" class="flex gap-2 text-muted-foreground">
                <CircleCheck class="size-4 shrink-0 mt-0.5 text-green-600" />
                <span>
                  <span class="font-medium text-foreground">Expected:</span>
                  {{ step.result }}
                </span>
              </p>

              <ul v-if="step.checks" class="flex flex-col gap-2">
                <li
                  v-for="check in step.checks"
                  :key="check"
                  class="flex gap-2 text-muted-foreground"
                >
                  <CircleCheck class="size-4 shrink-0 mt-0.5 text-green-600" />
                  <span>{{ check }}</span>
                </li>
              </ul>
            </div>
          </div>
        </template>
      </CardContent>
    </Card>
  </div>
</template>
