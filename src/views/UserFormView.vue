<template>
  <div class="user-form">
    <section>
      <header>
        <button type="button" @click="cancel">
          <iconify-icon icon="mdi:arrow-left" />
          Volver
        </button>
        <h2>{{ pageTitle }}</h2>
      </header>

      <form @submit.prevent="handleSubmit">
        <div v-if="error">{{ error }}</div>

        <div>
          <label for="name">Nombre</label>
          <input id="name" v-model="name" type="text" name="name" required />
        </div>

        <div>
          <label for="email">Correo</label>
          <input id="email" v-model="email" type="email" name="email" required />
        </div>

        <div>
          <label for="phone">Teléfono</label>
          <input id="phone" v-model="phone" type="tel" name="phone" />
        </div>

        <div>
          <label for="role">Rol</label>
          <select id="role" v-model="role" name="role">
            <option v-for="r in ROLES" :key="r" :value="r">{{ r }}</option>
          </select>
        </div>

        <div>
          <button type="button" @click="cancel">
            <iconify-icon icon="mdi:close" />
            Cancelar
          </button>
          <button type="submit">
            <iconify-icon icon="mdi:content-save" />
            {{ isEdit ? 'Guardar' : 'Crear' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getUserById, createUser, updateUser } from '@/services/usersService'
import { ROLES } from '@/types/user'

const router = useRouter()
const route = useRoute()
const id = computed(() => route.params.id as string | undefined)
const isEdit = computed(() => Boolean(id.value))

const name = ref('')
const email = ref('')
const phone = ref('')
const role = ref<string>(ROLES[0])
const error = ref<string | null>(null)

const pageTitle = computed(() => (isEdit.value ? 'Editar usuario' : 'Nuevo usuario'))

onMounted(() => {
  if (isEdit.value && id.value) {
    const user = getUserById(id.value)
    if (user) {
      name.value = user.name
      email.value = user.email
      phone.value = user.phone
      role.value = user.role
    } else {
      router.replace('/users')
    }
  }
})

function cancel() {
  router.push('/users')
}

function handleSubmit() {
  error.value = null
  if (!name.value.trim()) {
    error.value = 'El nombre es obligatorio.'
    return
  }
  if (!email.value.trim()) {
    error.value = 'El correo es obligatorio.'
    return
  }

  if (isEdit.value && id.value) {
    updateUser({
      id: id.value,
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      role: role.value,
    })
  } else {
    createUser({
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      role: role.value,
    })
  }
  router.push('/users')
}
</script>

<style lang="scss" scoped>
@use '@/styles/util/variables' as *;
@use '@/styles/util/mixin' as *;

.user-form {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100%;
  width: 100%;
  padding-top: $spacing-6;
}

.user-form > section {
  background-color: $color-surface;
  border-radius: $radius-lg;
  padding: $spacing-6;
  box-shadow: $shadow-md;
  border: 1px solid $color-border;
  max-width: 420px;
  width: 100%;
}

.user-form > section > header {
  margin-bottom: $spacing-6;
}

.user-form > section > header > button:first-child {
  margin-bottom: $spacing-3;
  @include button-base;
  padding: $spacing-2 $spacing-4;
  border-color: $color-border;
  background-color: transparent;
  color: $color-text;
}

.user-form > section > header > button:first-child :deep(iconify-icon) {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.user-form > section > header > h2 {
  margin: 0;
  font-size: $font-size-xl;
  font-weight: 600;
  color: $color-text;
}

.user-form > section > form {
  display: flex;
  flex-direction: column;
  gap: $spacing-4;
}

.user-form > section > form > div:not(:has(label)):not(:has(button)) {
  font-size: $font-size-sm;
  color: $color-danger;
}

.user-form > section > form > div {
  display: flex;
  flex-direction: column;
  gap: $spacing-1;
}

.user-form > section > form > div > label {
  font-size: $font-size-sm;
  font-weight: 500;
  color: $color-text;
}

.user-form > section > form > div > input,
.user-form > section > form > div > select {
  padding: $spacing-2 $spacing-3;
  font-size: $font-size-sm;
  border-radius: $radius-md;
  border: 1px solid $color-border;
  outline: none;
}

.user-form > section > form > div > input:focus,
.user-form > section > form > div > select:focus {
  border-color: $c5;
}

.user-form > section > form > div:last-child {
  flex-direction: row;
  gap: $spacing-3;
  margin-top: $spacing-2;
}

.user-form > section > form > div:last-child > button {
  @include button-base;
  padding: $spacing-2 $spacing-4;
  display: inline-flex;
  align-items: center;
  gap: $spacing-2;
}

.user-form > section > form > div:last-child > button :deep(iconify-icon) {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.user-form > section > form > div:last-child > button[type='button'] {
  border-color: $color-border;
  background-color: transparent;
  color: $color-text;
}

.user-form > section > form > div:last-child > button[type='submit'] {
  @include button-variant($c1);
}
</style>
