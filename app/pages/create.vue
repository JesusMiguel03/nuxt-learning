<script lang="ts" setup>
import { FetchError } from "ofetch"

const errorMessage = ref("")
const loading = ref(false)
const taskName = ref("")

async function onSubmit () {
  if (!taskName.value.trim()) {
    errorMessage.value = "Task is required"
    return
  }

  try {
    loading.value = true
    errorMessage.value = ""
    const result = await $fetch("/api/tasks", {
      method: "POST",
      body: {
        description: taskName.value
      }
    })

    navigateTo({
      name: 'tasks-id',
      params: {
        id: result.id
      }
    })
  } catch (e) {
    const error = e as FetchError
    errorMessage.value = error.statusMessage || "Unknown error"
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <article v-if="loading" aria-busy>
    </article>
    <article class="error" v-else-if="errorMessage">
      {{ errorMessage }}
    </article>
    <form @submit.prevent="onSubmit">
      <label>
        Task
        <input type="text" v-model="taskName" name="title" />
      </label>
      <div class="button-container">
        <button>Create</button>
      </div>
    </form>
  </div>
</template>
