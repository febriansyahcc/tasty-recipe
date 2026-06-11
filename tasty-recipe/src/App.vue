<template>
  <div>
    <header-web></header-web>
    <router-view></router-view>
    <footer-web></footer-web>
  </div>
</template>
<script setup> 
import HeaderWeb from "./components/header/WebHeader.vue"
import FooterWeb from "./components/footer/WebFooter.vue"

import { useStore } from "vuex"
import Cookies from "js-cookie"

const store = useStore()
const token = Cookies.get("jwt")
const uid = Cookies.get("UID")

if (token && uid) {
  store.dispatch("auth/getUser", uid)
}
</script>