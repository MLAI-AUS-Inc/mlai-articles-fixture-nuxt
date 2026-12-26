<template>
  <main>
    <h1>MLAI framework sandbox</h1>
    <p>A website used to verify one-click article preparation.</p>
    <p v-if="$route.path === '/'"><NuxtLink to="/blog/">Blog</NuxtLink></p>
  </main>
</template>
