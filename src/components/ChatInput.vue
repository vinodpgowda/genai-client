<script setup>
import { ref } from 'vue'
const emit = defineEmits(['send'])
const text = ref('')
const props = defineProps({ loading: Boolean })

function onSend() {
  const t = text.value.trim()
  if (!t || props.loading) return
  emit('send', t)
  text.value = ''
}
</script>

<template>
  <div class="input">
    <input
      v-model="text"
      placeholder="Type your message…"
      @keydown.enter.exact.prevent="onSend"
    />
    <button :disabled="loading || !text.trim()" @click="onSend">
      {{ loading ? 'Sending…' : 'Send' }}
    </button>
  </div>
</template>

<style scoped>
.input { display:flex; gap:.5rem; }
input { flex:1; padding:.6rem .8rem; border:1px solid #ddd; border-radius:8px; }
button { padding:.6rem .9rem; border-radius:8px; border:1px solid #ddd; background:#fff; cursor:pointer; }
button:disabled { opacity:.6; cursor:not-allowed; }
</style>
