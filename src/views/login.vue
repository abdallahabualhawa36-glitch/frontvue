<template>
  <form @submit.prevent="login">
    <div class="min-h-screen flex items-center justify-center bg-stone-100 px-4">

      <div class="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl grid lg:grid-cols-2">

        <!-- Left Side -->
        <div
          class="hidden lg:flex flex-col items-center justify-center bg-[#204a74] text-white p-10"
        >
          <h1 class="text-4xl font-bold mb-4">
            Welcome Back
          </h1>

        </div>

        <!-- Right Side -->
        <div class="p-10">

          <h2 class="mb-8 text-3xl font-bold text-stone-800">
            Login
          </h2>

          <!-- Email -->
          <div class="mb-5">
            <label class="mb-2 block font-semibold text-stone-700">
              Email
            </label>

            <input
              v-model="form.email"
              type="email"
              placeholder="Enter your email"
              class="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-[#204a74] focus:ring-2 focus:ring-[#204a74]/20"
            />
          </div>

          <!-- Password -->
          <div class="mb-8">
            <label class="mb-2 block font-semibold text-stone-700">
              Password
            </label>

            <input
              v-model="form.password"
              type="password"
              placeholder="****"
              class="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-[#204a74] focus:ring-2 focus:ring-[#204a74]/20"
            />
          </div>

          <!-- Button -->
          <button
            type="submit"
            class="w-full rounded-xl bg-[#204a74] py-3 font-semibold text-white transition hover:bg-[#183957]"
          >
            Sign In
          </button>

        </div>

      </div>

    </div>
  </form>
</template>

<script>
import api from "../services/api";

export default {
  name: "Login",

  data() {
    return {
      form: {
        email: "",
        password: "",
      },
    };
  },

  methods: {
    async login() {
      try {
        const response = await api.post("/login", this.form);

        localStorage.setItem("token", response.data.Token);

        alert("Login success");

        if (response.data.User.role === "teacher") {
          this.$router.push("/courses");
        } else {
          this.$router.push("/student");
        }
      } catch (error) {
        console.log(error.response?.data);
      }
    },
  },
};
</script>