<template>
  <div>
    <header-web></header-web>
    <router-view></router-view>
    <footer-web></footer-web>
  </div>
</template>
<script setup>
import HomePage from "./components/pages/HomePage.vue" 
import HeaderWeb from "./components/header/WebHeader.vue"
import FooterWeb from "./components/footer/WebFooter.vue"
</script>