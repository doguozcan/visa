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
      <CardTitle>Get Started!</CardTitle>
      <CardDescription>Create your account by entering your details.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="registration.store">
        <FieldGroup>
          <FormField
            name="fullName"
            label="Full Name"
            type="text"
            :error="errors.fullName"
            required
          />
          <FormField name="email" label="Email" type="text" :error="errors.email" required />
          <FormField
            name="password"
            label="Password"
            type="password"
            :error="errors.password"
            required
          />
          <FormField
            name="passwordConfirmation"
            label="Password Confirmation"
            type="password"
            :error="errors.passwordConfirmation"
            required
          />
          <Field>
            <Button :disabled="processing">Sign Up</Button>
            <FieldDescription class="text-center">
              Already have an account? <Link route="session.create">Sign in!</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
