<script setup lang="ts">
import { FileCode, Terminal } from '@lucide/vue'
import { computed } from 'vue'
import { useHighlightedCode } from '~/components/ui/code-block'

const props = defineProps<{
  code: string
  file?: string
  language?: string
}>()

const language = computed(() => props.language ?? props.file?.split('.').pop() ?? 'text')
const lines = useHighlightedCode(
  () => props.code,
  () => language.value
)
const isCommand = computed(() => language.value === 'bash')
</script>

<template>
  <CodeBlock size="sm">
    <CodeBlockHeader v-if="file">
      <CodeBlockTitle>
        <FileCode />
        {{ file }}
      </CodeBlockTitle>
      <CodeBlockActions>
        <CodeBlockCopyButton :value="code" />
      </CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockActions v-else>
      <CodeBlockCopyButton :value="code" />
    </CodeBlockActions>

    <CodeBlockContent :line-numbers="!isCommand" class="max-h-96">
      <CodeBlockLine v-for="(line, index) in lines" :key="index">
        <Terminal
          v-if="isCommand"
          class="inline size-3.5 me-2 align-[-2px] text-muted-foreground select-none"
        />
        <CodeBlockToken v-for="(token, tokenIndex) in line" :key="tokenIndex" :token="token" />
      </CodeBlockLine>
    </CodeBlockContent>
  </CodeBlock>
</template>
