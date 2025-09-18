<script lang="ts" setup>
import { FetchError } from "ofetch"

const errorMessage = ref("")

const {
  data: tasks,
  error,
  status,
  refresh
} = await useFetch("/api/tasks", {
  lazy: true,
})

const handleDeleteTask = async (id: number) => {
  try {
    $fetch(`/api/tasks/${id}`, {
      method: "DELETE"
    })

    await refresh()
  } catch (e) {
    const error = e as FetchError
    errorMessage.value = error.statusMessage || "Task couldn't be deleted"
  }
}
</script>

<template>
  <div>
    <article v-if="status === 'pending'" aria-busy="true"></article>
    <article class="error" v-else-if="error">{{ error.statusMessage }}</article>
    <div v-else>
      <article v-for="task in tasks" :key="task.id">
        {{ task.description }}
        <div class="button-container">
          <NuxtLink role="button" :to="{ name: 'tasks-id', params: { id: task.id } }">View</NuxtLink>
          <button @click="handleDeleteTask(task.id)">Delete</button>
        </div>
      </article>
    </div>
  </div>
</template>
