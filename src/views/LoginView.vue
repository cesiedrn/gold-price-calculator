<template>
  <div class="container">
    <h2>Login</h2>

    <input
      type="text"
      placeholder="Username"
      v-model="username"
    />

    <input
      type="password"
      placeholder="Password"
      v-model="password"
    />

    <button @click="handleLogin">Login</button>

    <p v-if="error" style="color:red">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { authController } from "../controllers/authController";

const username = ref("");
const password = ref("");
const error = ref("");

function handleLogin() {
  const success = authController.login(username.value, password.value);

  if (!success) {
    error.value = "Invalid username or password";
  } else {
    window.location.reload();
  }
}
</script>

<style>
.container {
  max-width: 300px;
  margin: auto;
  padding: 20px;
}
input, button {
  width: 100%;
  margin-bottom: 10px;
}
</style>
