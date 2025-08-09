<template>
  <div class="app">
    <header class="header">
      <h1>Hackathon Platform</h1>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/chat">Chat</router-link>
      </nav>
    </header>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.header { display:flex; gap:1rem; align-items:center; padding:1rem; border-bottom:1px solid #eee; }
nav a { margin-right:1rem; }
.content { max-width: 900px; margin: 0 auto; padding: 1rem; }
</style>
