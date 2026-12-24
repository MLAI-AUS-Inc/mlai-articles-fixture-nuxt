<template>
  <main>
    <h1>MLAI framework sandbox</h1>
    <p>A website used to verify one-click article preparation.</p>
    <NuxtLink v-if="$route.path === '/'" to="/blog/">Blog</NuxtLink>
  </main>
</template>
