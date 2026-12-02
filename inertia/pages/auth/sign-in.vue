<script setup lang="ts">
import { Form, Link } from '@adonisjs/inertia/vue'
import AppLayout from '~/layouts/app.vue'

defineOptions({
  layout: AppLayout,
})
</script>

<template>
  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>Welcome Back!</CardTitle>
      <CardDescription>Enter your credentials to access your account.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="session.store">
        <FieldGroup>
          <FormField name="email" label="Email" type="text" :error="errors.email" required />
          <FormField
            name="password"
            label="Password"
            type="password"
            :error="errors.password"
            required
          />
          <Field orientation="horizontal">
            <Checkbox id="rememberMe" name="rememberMe" :default-value="true" />
            <FieldLabel for="rememberMe">Remember me</FieldLabel>
          </Field>
          <Field>
            <Button :disabled="processing">Sign In</Button>
            <FieldDescription class="text-center">
              Don't have an account? <Link route="registration.create">Sign up!</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
