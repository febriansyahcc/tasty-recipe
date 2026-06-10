<template>
    <div class="header__navbar row justify-content-between align-items-center" style="width: 450px">
      
        <!-- Search Menu -->
        <search-menu></search-menu>
        <!-- Signup Menu -->
        <signup-menu></signup-menu>

    </div>
</template>
<script setup>
import SearchMenu from "./SearchMenu.vue"
import SignupMenu from "./SignupMenu.vue"
</script>