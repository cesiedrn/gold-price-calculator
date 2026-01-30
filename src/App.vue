<template>
  <LoginView v-if="!loggedIn" />
  <div v-else>
    <button class="logout" @click="logout">Logout</button>
    <GoldCalculator />
  </div>
</template>

<script setup>
import { ref } from "vue";
import LoginView from "./views/LoginView.vue";
import GoldCalculator from "./views/GoldCalculator.vue";
import { authModel } from "./models/authModel";
import { authController } from "./controllers/authController";

const loggedIn = ref(authModel.isAuthenticated());

function logout() {
  authController.logout();
  window.location.reload();
}
</script>

<style>
.logout {
  float: right;
  margin: 10px;
}
</style>
