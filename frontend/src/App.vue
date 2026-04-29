<template>
  <div class="min-h-screen bg-gray-50">
    <nav-bar />
    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <footer-bar />
    <back-top />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import BackTop from './components/BackTop.vue'
</script>