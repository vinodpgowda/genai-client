<script setup>
import { useChatStore } from '@/stores/chat'
import ChatMessage from '@/components/ChatMessage.vue'
import ChatInput from '@/components/ChatInput.vue'
const chat = useChatStore()
</script>

<template>
  <section class="chat">
    <div class="messages" v-if="chat.messages.length">
      <ChatMessage v-for="m in chat.messages" :key="m.id" :msg="m" />
    </div>
    <div v-else class="empty">No messages yet. Say hi!</div>
    <ChatInput :loading="chat.loading" @send="chat.sendMessage" />
  </section>
</template>

<style scoped>
.chat { display:flex; flex-direction:column; gap:1rem; height:72vh; }
.messages { flex:1; overflow:auto; display:flex; flex-direction:column; gap:.75rem; padding: .5rem; border:1px solid #eee; border-radius:8px; }
.empty { color:#888; padding: 1rem; border:1px dashed #ddd; border-radius:8px; text-align:center; }
</style>
