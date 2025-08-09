import { defineStore } from 'pinia'
import axios from 'axios'

// dev: '' => Vite proxy handles /api → Django
// prod: full URL from .env.production
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
})

export const useChatStore = defineStore('chat', {
    state: () => ({
        messages: [],     // { id, role: 'user'|'assistant', text }
        loading: false,
    }),
    actions: {
        async sendMessage(text) {
            const trimmed = (text || '').trim()
            if (!trimmed || this.loading) return

            this.messages.push({ id: crypto.randomUUID(), role: 'user', text: trimmed })
            this.loading = true

            try {
                // Build short history to send (last few turns, excluding the just-typed user if you want)
                const history = this.messages
                    .filter(m => m.role !== 'system')
                    .slice(-8) // keep it small
                    .map(m => ({ role: m.role, content: m.text }))

                const { data } = await api.post('/api/chat/rag-generate/', {
                    message: trimmed,
                    history: history.slice(0, -1), // send prior turns, not the latest user again
                    // params: { max_tokens: 256, temperature: 0.7 } // optional
                })

                this.messages.push({
                    id: crypto.randomUUID(),
                    role: 'assistant',
                    text: data?.reply ?? '(no reply)',
                })
            } catch (err) {
                this.messages.push({
                    id: crypto.randomUUID(),
                    role: 'assistant',
                    text: 'Generation failed. Please try again.',
                })
            } finally {
                this.loading = false
            }
        },
    },
})
