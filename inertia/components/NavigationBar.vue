<script setup lang="ts">
import { usePage } from '@inertiajs/vue3'
import { Home, LayoutDashboard, LogOut, UserKey, UserPlus } from '@lucide/vue'
import { computed } from 'vue'

const page = usePage()
const user = computed(() => page.props.user)
</script>

<template>
  <nav class="sticky top-0 z-50 flex p-4 border-b bg-background">
    <div class="flex gap-2">
      <NavigationBarButton route="home">
        <Home />
        VISA
      </NavigationBarButton>

      <Separator v-if="user" orientation="vertical" />

      <NavigationBarButton v-if="user" route="dashboard">
        <LayoutDashboard />
        Dashboard
      </NavigationBarButton>
    </div>

    <div class="flex flex-1 justify-end space-x-2">
      <ThemeToggle />

      <NavigationBarButton v-if="user" route="session.destroy">
        <LogOut />
        Sign Out
      </NavigationBarButton>

      <template v-else>
        <NavigationBarButton route="session.create">
          <UserKey />
          Sign In
        </NavigationBarButton>

        <NavigationBarButton route="registration.create">
          <UserPlus />
          Sign Up
        </NavigationBarButton>
      </template>
    </div>
  </nav>
</template>
