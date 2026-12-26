<script setup>
import { articles } from '../../articles'

useHead({ title: 'Blog' })
</script>

<template>
  <main>
    <nav><NuxtLink to="/">Home</NuxtLink></nav>
    <h1>Blog</h1>
    <p v-if="!articles.length">No articles yet.</p>
    <article v-for="post in articles" :key="post.slug">
      <h2><NuxtLink :to="`/blog/${post.slug}/`">{{ post.title }}</NuxtLink></h2>
      <p><time :datetime="post.date">{{ post.day }}</time> · {{ post.author.name }}</p>
      <p>{{ post.description }}</p>
    </article>
  </main>
</template>

<style scoped>
main {
  max-width: 44rem;
  overflow-wrap: anywhere;
}
article + article {
  margin-top: 2rem;
}
</style>
