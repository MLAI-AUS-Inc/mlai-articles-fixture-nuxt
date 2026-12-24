<script setup lang="ts">
import { posts, formatDate } from '~/posts'

const slug = useRoute().params.slug
const post = posts.find(item => item.slug === slug)
if (!post) throw createError({ statusCode: 404, statusMessage: 'Article not found' })

const { author, cover } = post
useSeoMeta({
  title: post.seoTitle,
  description: post.description,
  ogType: 'article',
  ogTitle: post.title,
  ogDescription: post.description,
  ogImage: cover ? new URL(cover.url, 'https://mlai-aus-inc.github.io').href : undefined,
  ogImageAlt: cover?.alt,
})

const bodies = import.meta.glob<string>('../../posts/*/body.html', { query: '?raw', import: 'default' })
const body = await bodies[`../../posts/${slug}/body.html`]()
</script>

<template>
  <main>
    <nav><NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/blog/">Blog</NuxtLink></nav>
    <article>
      <h1>{{ post.title }}</h1>
      <p class="intro">{{ post.description }}</p>
      <div class="byline">
        <img v-if="author.picture" :src="author.picture" alt="" width="48" height="48">
        <div>
          By <a v-if="author.link" :href="author.link">{{ author.name }}</a><span v-else>{{ author.name }}</span><span v-if="author.role">, {{ author.role }}</span>
          <br>
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <template v-if="post.updated"> · Updated <time :datetime="post.updated">{{ formatDate(post.updated) }}</time></template>
        </div>
      </div>
      <figure v-if="cover">
        <img :src="cover.url" :alt="cover.alt" :width="cover.width" :height="cover.height">
        <figcaption v-if="cover.caption">{{ cover.caption }}</figcaption>
      </figure>
      <div class="body" v-html="body" />
      <footer v-if="author.bio || post.topics.length">
        <p v-if="author.bio">{{ author.bio }}</p>
        <p v-if="post.topics.length">Topics: {{ post.topics.join(', ') }}</p>
      </footer>
    </article>
  </main>
</template>

<style scoped>
article {
  max-width: 42rem;
  overflow-wrap: anywhere;
}
.intro, .body { font-size: 1.125rem; line-height: 1.55; }
.byline { display: flex; align-items: center; gap: .75rem; line-height: 1.4; }
.byline img { object-fit: cover; border-radius: 50%; }
figure { margin: 1.5rem 0; }
figure img, .body :deep(img) { display: block; max-width: 100%; height: auto; }
figcaption { margin-top: .5rem; font-style: italic; }
.body :deep(blockquote) { margin-inline: 0; padding-left: 1rem; border-left: 3px solid #aaa; }
.body :deep(pre), .body :deep(table) { display: block; overflow-x: auto; }
.body :deep(pre) { background: #f5f5f5; padding: 1rem; font-size: 1rem; }
.body :deep(table) { border-collapse: collapse; text-align: left; overflow-wrap: normal; }
.body :deep(th), .body :deep(td) { padding: .4rem .6rem; border: 1px solid #bbb; }
footer { border-top: 1px solid #bbb; line-height: 1.5; }
</style>
