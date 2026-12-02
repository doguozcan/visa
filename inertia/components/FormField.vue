<script setup lang="ts">
defineProps<{
  name: string
  label: string
  type: string
  error?: string
}>()

defineOptions({
  inheritAttrs: true,
})
</script>

<template>
  <Field>
    <FieldLabel :for="name">{{ label }}</FieldLabel>
    <Input :id="name" :name="name" :type="type" v-bind="$attrs" />
    <FieldDescription v-if="error" class="text-destructive">
      {{ error }}
    </FieldDescription>
  </Field>
</template>
