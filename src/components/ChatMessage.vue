<script setup>
defineProps({ msg: Object })
</script>

<template>
  <div class="bubble" :class="msg.role">
    <strong>{{ msg.role === 'user' ? 'You' : 'Assistant' }}: </strong>
    <span>{{ msg.text }}</span>
  </div>
</template>

<style scoped>
.bubble { padding:.6rem .8rem; border-radius:10px; max-width:75%; }
.bubble.user { align-self:flex-end; background:#46617f; }
.bubble.assistant { align-self:flex-start; background:#715bd6; }
</style>
