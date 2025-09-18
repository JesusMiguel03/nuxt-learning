<script setup lang="ts">
import { FetchError } from "ofetch"
const route = useRoute()

const errorMessage = ref("")
const taskName = ref("")
const isEditing = ref(false)
const loading = ref(false)

async function onSubmit () {
  if (!taskName.value.trim()) {
    errorMessage.value = "Task is required"
    return
  }

  try {
    loading.value = true
    errorMessage.value = ""
    await $fetch(`/api/tasks/${task.value?.id}`, {
      method: "PUT",
      body: {
        description: taskName.value,
      }
    })

    navigateTo("/")
  } catch (e) {
    const error = e as FetchError
    errorMessage.value = error.statusMessage || "Unknown error"
  } finally {
    loading.value = false
    isEditing.value = false
  }
}

const { data: task, error, status } = await useFetch(`/api/tasks/${route.params.id}`, {
  lazy: true
})

watchEffect(() => {
  if (task.value?.description != null) {
    taskName.value = task.value.description
  }
})
const handleIsEditing = () => {
  isEditing.value = !isEditing.value
}
</script>

<template>
  <article v-if="status === 'pending'" aria-busy="true"></article>
  <article class="error" v-else-if="error">{{ error.statusMessage }}</article>
  <div v-else-if="task">
    <article v-if="!isEditing">
      {{ task?.description }}
    </article>
    <form v-if="isEditing" @submit.prevent="onSubmit">
      <label>
        Task
        <input type="text" v-model="taskName" name="title" />
      </label>
      <div class="button-container">
        <button>Update</button>
      </div>
    </form>
    <button @click="handleIsEditing">
      Edit task
    </button>
  </div>
</template>