export type GettingStartedStep = {
  title: string
  description: string
  command?: string
  file?: string
  code?: string
  result?: string
  checks?: string[]
}

export const gettingStartedSteps: GettingStartedStep[] = [
  {
    title: 'Start the dev server',
    description:
      'Keep it running in its own terminal for every step below. Besides serving the app, it regenerates the controller index, route names and frontend types whenever you add a file.',
    command: 'npm run dev',
    result:
      'The terminal shows "Server address: http://localhost:3333" and "watching file system for changes...".',
  },
  {
    title: 'Generate the Note model, migration, controller and transformer',
    description: 'Run this in a second terminal, from the project root.',
    command: 'node ace make:model Note -m -c -t',
    result:
      'Four "DONE: create" lines: app/models/note.ts, database/migrations/<timestamp>_create_notes_table.ts, app/transformers/note_transformer.ts and app/controllers/notes_controller.ts.',
  },
  {
    title: 'Describe the notes table',
    description:
      'Replace the generated migration so each note has an owner, a title and an optional body. Deleting a user also deletes their notes.',
    file: 'database/migrations/<timestamp>_create_notes_table.ts',
    code: `import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'notes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().notNullable().references('users.id').onDelete('CASCADE')
      table.string('title').notNullable()
      table.text('content').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}`,
  },
  {
    title: 'Create the table',
    description: 'Runs the migration against the SQLite database in tmp/db.sqlite3.',
    command: 'node ace migration:run',
    result:
      '"Schema classes generated". database/schema.ts now has a NoteSchema class with id, userId, title, content, createdAt and updatedAt; app/models/note.ts already extends it.',
  },
  {
    title: 'Validate the form input',
    description:
      'Generate a validator, then replace its contents. A title must be 3 to 100 characters.',
    command: 'node ace make:validator note',
    file: 'app/validators/note.ts',
    code: `import vine from '@vinejs/vine'

export const createNoteValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(100),
  content: vine.string().trim().maxLength(1000).optional(),
})`,
  },
  {
    title: 'Choose what the frontend receives',
    description:
      'The transformer picks which fields are sent to the page. The dev server turns it into a Data.Note type you can use in Vue.',
    file: 'app/transformers/note_transformer.ts',
    code: `import { BaseTransformer } from '@adonisjs/core/transformers'
import Note from '#models/note'

export default class NoteTransformer extends BaseTransformer<Note> {
  toObject() {
    return this.pick(this.resource, ['id', 'title', 'content', 'createdAt'])
  }
}`,
  },
  {
    title: 'Write the controller',
    description:
      "List the signed-in user's notes, create one, and delete one. Every query is scoped to auth.user, so nobody can see or delete someone else's notes.",
    file: 'app/controllers/notes_controller.ts',
    code: `import Note from '#models/note'
import NoteTransformer from '#transformers/note_transformer'
import { createNoteValidator } from '#validators/note'
import type { HttpContext } from '@adonisjs/core/http'

export default class NotesController {
  async index({ inertia, auth }: HttpContext) {
    const notes = await Note.query().where('userId', auth.user!.id).orderBy('createdAt', 'desc')

    return inertia.render('notes/index', { notes: NoteTransformer.transform(notes) })
  }

  async store({ request, response, auth, session }: HttpContext) {
    const { title, content } = await request.validateUsing(createNoteValidator)

    await Note.create({ title, content, userId: auth.user!.id })

    session.flash('success', 'Note created!')

    return response.redirect().toRoute('notes.index')
  }

  async destroy({ params, response, auth, session }: HttpContext) {
    const note = await Note.query()
      .where('id', params.id)
      .where('userId', auth.user!.id)
      .firstOrFail()

    await note.delete()

    session.flash('success', 'Note deleted!')

    return response.redirect().toRoute('notes.index')
  }
}`,
  },
  {
    title: 'Register the routes',
    description:
      'Add these three lines inside the group that uses middleware.auth(), right under the sign-out route. controllers.Notes only exists while the dev server from step 1 is running.',
    file: 'start/routes.ts',
    code: `    router.get('notes', [controllers.Notes, 'index'])
    router.post('notes', [controllers.Notes, 'store'])
    router.delete('notes/:id', [controllers.Notes, 'destroy'])`,
    result: 'node ace list:routes shows notes.index, notes.store and notes.destroy.',
  },
  {
    title: 'Build the page',
    description:
      'Scaffold the page (the generator saves it as notes/index.vue, matching the controller), then replace its contents with a form and the list of notes.',
    command: 'node ace make:page notes/index',
    file: 'inertia/pages/notes/index.vue',
    code: `<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Form } from '@adonisjs/inertia/vue'
import { type Data } from '@generated/data'
import { Trash2 } from '@lucide/vue'

defineProps<{ notes: Data.Note[] }>()

const formatDate = (date: string) =>
  new Date(date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
</script>

<template>
  <Head title="Notes" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <Card>
      <CardHeader>
        <CardTitle>New note</CardTitle>
        <CardDescription>Write something down. Only you can see your notes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form v-slot="{ processing, errors }" route="notes.store" reset-on-success>
          <FieldGroup>
            <Field>
              <FieldLabel for="title">Title</FieldLabel>
              <Input id="title" name="title" type="text" />
              <FieldDescription v-if="errors.title" class="text-destructive">
                {{ errors.title }}
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel for="content">Content</FieldLabel>
              <textarea
                id="content"
                name="content"
                rows="4"
                class="w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs"
              />
              <FieldDescription v-if="errors.content" class="text-destructive">
                {{ errors.content }}
              </FieldDescription>
            </Field>
            <Field>
              <Button :disabled="processing">Save note</Button>
            </Field>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>

    <p v-if="notes.length === 0" class="text-center text-muted-foreground">
      No notes yet. Create your first one above!
    </p>

    <Card v-for="note in notes" :key="note.id">
      <CardHeader>
        <CardTitle>{{ note.title }}</CardTitle>
        <CardDescription>{{ formatDate(note.createdAt!) }}</CardDescription>
        <CardAction>
          <Form route="notes.destroy" :params="{ id: note.id }">
            <Button variant="ghost" size="icon" aria-label="Delete note">
              <Trash2 />
            </Button>
          </Form>
        </CardAction>
      </CardHeader>
      <CardContent v-if="note.content" class="whitespace-pre-line text-sm">
        {{ note.content }}
      </CardContent>
    </Card>
  </div>
</template>`,
  },
  {
    title: 'Link it from the navigation bar',
    description:
      'Add NotebookPen to the @lucide/vue import, then paste this right after the Dashboard button.',
    file: 'inertia/components/NavigationBar.vue',
    code: `      <NavigationBarButton v-if="user" route="notes.index">
        <NotebookPen />
        Notes
      </NavigationBarButton>`,
  },
  {
    title: 'Try it in the browser',
    description:
      'Open http://localhost:3333/notes (or click Notes in the navigation bar) and check each behavior.',
    checks: [
      'Type "Hi" as the title and click Save note: "The title field must have at least 3 characters" appears in red and nothing is saved.',
      'Enter a longer title and some content, then save: a "Note created!" toast appears, the form clears, and the note shows below with its date.',
      'Click the trash icon on the note: a "Note deleted!" toast appears and the list is empty again.',
      'Sign out and open /notes: you are sent to the sign-in page.',
      'Optional: run npm run typecheck. It finishes with no errors.',
    ],
  },
]
