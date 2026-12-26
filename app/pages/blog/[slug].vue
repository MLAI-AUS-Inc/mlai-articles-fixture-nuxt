<script setup>
import { articles } from '../../articles'

const { slug } = useRoute().params
const post = articles.find(entry => entry.slug === slug)
const bodies = import.meta.glob('../../articles/*/body.html', { query: '?raw', import: 'default' })
const loadBody = bodies[`../../articles/${slug}/body.html`]
if (!post || !loadBody) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

// Only local media paths need the deployment prefix, not links in the prose.
const { baseURL } = useRuntimeConfig().app
const mediaUrl = path => baseURL + path.slice(1)
const body = (await loadBody()).replace(/(src|href)="\/blog-media\//g, `$1="${baseURL}blog-media/`)
const { author, cover } = post
useSeoMeta({
  title: post.seoTitle,
  description: post.description,
  ogType: 'article',
  ogTitle: post.title,
  ogDescription: post.description,
  ogImage: cover ? new URL(mediaUrl(cover.url), 'https://mlai-aus-inc.github.io').href : undefined,
  ogImageAlt: cover?.alt,
})
</script>

<template>
  <main>
    <nav><NuxtLink to="/blog/">Blog</NuxtLink></nav>
    <article>
      <h1>{{ post.title }}</h1>
      <p class="byline">
        <img v-if="author.picture" :src="mediaUrl(author.picture.url)" :alt="author.picture.alt" width="48" height="48">
        <span>
          By
          <a v-if="author.link" :href="author.link">{{ author.name }}</a>
          <template v-else>{{ author.name }}</template>{{ author.role ? `, ${author.role}` : '' }}
          <br>
          <time :datetime="post.date">{{ post.day }}</time>
          <template v-if="post.updated"> · Updated <time :datetime="post.updated">{{ post.updatedDay }}</time></template>
        </span>
      </p>
      <p>{{ post.description }}</p>
      <figure v-if="cover">
        <img :src="mediaUrl(cover.url)" :alt="cover.alt" :width="cover.width" :height="cover.height">
        <figcaption v-if="cover.caption">{{ cover.caption }}</figcaption>
      </figure>
      <div class="body" v-html="body" />
      <footer>
        <p v-if="post.topics.length">Topics: {{ post.topics.join(', ') }}</p>
        <p v-if="author.bio">{{ author.bio }}</p>
        <p><NuxtLink to="/blog/">All articles</NuxtLink></p>
      </footer>
    </article>
  </main>
</template>

<style scoped>
main {
  max-width: 44rem;
  overflow-wrap: anywhere;
}
.byline {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.byline img {
  object-fit: cover;
}
.body, footer {
  line-height: 1.5;
}
.body :deep(h2), .body :deep(h3) {
  line-height: 1.2;
}
figure {
  margin-inline: 0;
}
figcaption {
  font-style: italic;
}
figure img, .body :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
}
.body :deep(pre) {
  white-space: pre-wrap;
}
.body :deep(table) {
  display: block;
  overflow-x: auto;
  border-collapse: collapse;
}
.body :deep(th), .body :deep(td) {
  padding: 0.25rem 0.5rem;
  border: 1px solid #aaa;
  text-align: left;
  overflow-wrap: normal;
}
</style>
