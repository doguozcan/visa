<template>
  <NavigationBar />

  <div class="flex p-4 min-h-[calc(100vh-(--spacing(16)))] bg-background">
    <slot />
  </div>

  <Toaster />
</template>
