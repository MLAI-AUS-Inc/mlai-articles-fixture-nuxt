<script setup lang="ts">
import { posts, formatDate } from '~/posts'

useHead({ title: 'Blog | MLAI framework sandbox' })
</script>

<template>
  <main>
    <NuxtLink to="/">Home</NuxtLink>
    <h1>Blog</h1>
    <p v-if="!posts.length">No articles yet.</p>
    <article v-for="post in posts" :key="post.slug">
      <h2><NuxtLink :to="`/blog/${post.slug}/`">{{ post.title }}</NuxtLink></h2>
      <time :datetime="post.date">{{ formatDate(post.date) }}</time> · {{ post.author.name }}
      <p>{{ post.description }}</p>
    </article>
  </main>
</template>

<style scoped>
article {
  max-width: 42rem;
  margin-bottom: 2rem;
  overflow-wrap: anywhere;
}
h2 { margin-bottom: .4rem; }
p { line-height: 1.5; }
</style>
