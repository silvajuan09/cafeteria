<script setup lang="ts">
import HeaderSection from './components/HeaderSection.vue';
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <HeaderSection />
  <main>
    <RouterView />
  </main>
  <FooterSection />
</template>

<style scoped></style>
