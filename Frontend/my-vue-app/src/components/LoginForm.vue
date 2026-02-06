<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <div>
        <label>Username:</label>
        <input v-model="username" type="text" required />
      </div>
      <div>
        <label>Password:</label>
        <input v-model="password" type="password" required />
      </div>
      <button type="submit">Login</button>
    </form>

    <p v-if="error" style="color: red;">{{ error }}</p>
    <p v-if="token" style="color: green;">Login successful! Token received.</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const username = ref('')
const password = ref('')
const error = ref('')
const token = ref('')

const login = async () => {
  error.value = ''
  token.value = ''

  try {
    const res = await axios.post('http://localhost:5000/login', {
      username: username.value,
      password: password.value
    })

    token.value = res.data.token
    console.log('Token:', token.value)

    // Save token for protected routes
    localStorage.setItem('token', token.value)
  } catch (err) {
    error.value = err.response?.data?.message || 'Login failed'
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
}
input {
  width: 100%;
  padding: 8px;
  margin: 5px 0 15px;
}
button {
  padding: 10px 15px;
}
</style>
