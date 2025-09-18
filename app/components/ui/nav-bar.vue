<template>
  <div>
    <nav class="container">
        <ul>
          <li>
            <NuxtLink to="/">Task app</NuxtLink>
          </li>
        </ul>
        <ul>
          <li>
            <NuxtLink :to="{ name: 'create' }">Create Task</NuxtLink>
          </li>
        </ul>
      </nav>
  </div>
</template>