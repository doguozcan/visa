<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
</script>

<template>
  <Head title="Sign In" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>Welcome Back!</CardTitle>
      <CardDescription>Enter your credentials to access your account.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="session.store">
        <FieldGroup>
          <Field>
            <FieldLabel for="email">Email</FieldLabel>
            <Input id="email" name="email" type="text" required />
            <FieldDescription v-if="errors.email" class="text-destructive">
              {{ errors.email }}
            </FieldDescription>
          </Field>
          <Field>
            <FieldLabel for="password">Password</FieldLabel>
            <Input id="password" name="password" type="password" required />
            <FieldDescription v-if="errors.password" class="text-destructive">
              {{ errors.password }}
            </FieldDescription>
          </Field>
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
