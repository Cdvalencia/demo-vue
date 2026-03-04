<template>
  <div class="login">
    <form @submit.prevent="handleSubmit">
      <div>
        <label for="email">Correo electrónico</label>
        <input
          id="email"
          v-model="email"
          type="email"
          name="email"
          autocomplete="email"
          required
        />
      </div>
      <div>
        <label for="password">Contraseña</label>
        <input
          id="password"
          v-model="password"
          type="password"
          name="password"
          autocomplete="current-password"
          required
        />
      </div>
      <div v-if="error">{{ error }}</div>
      <button type="submit" :disabled="loading">
        {{ loading ? 'Ingresando...' : 'Iniciar sesión' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'

const { isAuthenticated, login } = useAuth()
const email = ref('demo@example.com')
const password = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

async function handleSubmit() {
  if (!email.value.trim()) {
    error.value = 'El correo es obligatorio.'
    return
  }
  loading.value = true
  error.value = null
  try {
    await login(email.value.trim(), password.value)
  } catch {
    error.value = 'No se pudo iniciar sesión. Revisa tu configuración de API.'
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/util/variables' as *;

.login > form {
  display: flex;
  flex-direction: column;
  gap: $spacing-4;
}

.login > form > div {
  display: flex;
  flex-direction: column;
  gap: $spacing-1;
}

.login > form > div > label {
  font-size: $font-size-sm;
  font-weight: 500;
  color: $color-text;
}

.login > form > div > input {
  padding: $spacing-2 $spacing-3;
  font-size: $font-size-sm;
  border-radius: $radius-md;
  border: 1px solid $color-border;
  outline: none;
}

.login > form > div > input:focus {
  border-color: $c5;
  box-shadow: 0 0 0 1px rgba($c5, 0.2);
}

.login > form > div:not(:has(label)) {
  font-size: $font-size-xs;
  color: $color-danger;
}

.login > form > button {
  margin-top: $spacing-2;
  padding: $spacing-2 $spacing-3;
  border-radius: $radius-md;
  border: none;
  background-color: $c1;
  color: $color-surface;
  font-size: $font-size-sm;
  font-weight: 500;
  cursor: pointer;
}

.login > form > button:disabled {
  opacity: 0.7;
  cursor: default;
}
</style>
