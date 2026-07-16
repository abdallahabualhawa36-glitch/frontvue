```vue
<template>
  <form
    class="min-h-screen bg-stone-100 px-4 py-10"
    @submit.prevent="register"
  >
    <div class="flex min-h-[calc(100vh-5rem)] items-center justify-center">
      <div
        class="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl lg:grid-cols-2"
      >
        <!-- Left Side -->
        <div
          class="hidden min-h-[650px] flex-col items-center justify-center bg-[#204a74] px-10 text-center text-white lg:flex"
        >
          <h1 class="text-5xl font-bold leading-tight tracking-tight">
            Educational
            <br />
            Platform
          </h1>

          <p class="mt-6 max-w-sm text-lg leading-8 text-blue-100">
            Create your account and start your learning journey.
          </p>
        </div>

        <!-- Right Side -->
        <div class="bg-white p-6 sm:p-10 lg:p-12">
          <h2 class="mb-8 text-3xl font-bold text-stone-900">
            Register
          </h2>

          <!-- First Name -->
          <div class="mb-5">
            <label
              for="firstname"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              First Name
            </label>

            <input
              id="firstname"
              v-model="form.firstname"
              type="text"
              placeholder="Enter your First Name"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Last Name -->
          <div class="mb-5">
            <label
              for="lastname"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              Last Name
            </label>

            <input
              id="lastname"
              v-model="form.lastname"
              type="text"
              placeholder="Enter your Last Name"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Email -->
          <div class="mb-5">
            <label
              for="email"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              Email
            </label>

            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="Enter your email"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Password -->
          <div class="mb-5">
            <label
              for="password"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              Password
            </label>

            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="****"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Password Confirmation -->
          <div class="mb-6">
            <label
              for="password_confirmation"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              Password Confirmation
            </label>

            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              placeholder="****"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Gender -->
          <div class="mb-6">
            <span class="mb-3 block text-sm font-semibold text-stone-700">
              Gender
            </span>

            <div class="flex flex-wrap gap-6">
              <label
                for="male"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="male"
                  v-model="form.gender"
                  type="radio"
                  name="gender"
                  value="Male"
                  required
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#204a74] focus:ring-[#204a74]"
                />

                <span>Male</span>
              </label>

              <label
                for="female"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="female"
                  v-model="form.gender"
                  type="radio"
                  name="gender"
                  value="Female"
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#204a74] focus:ring-[#204a74]"
                />

                <span>Female</span>
              </label>
            </div>
          </div>

          <!-- Birth Date -->
          <div class="mb-6">
            <label
              for="birthdate"
              class="mb-2 block text-sm font-semibold text-stone-700"
            >
              Birth Date
            </label>

            <input
              id="birthdate"
              v-model="form.birthdate"
              type="date"
              required
              class="w-full border-0 border-b-2 border-stone-300 bg-transparent px-1 py-3 text-stone-700 outline-none transition focus:border-cyan-500 focus:ring-0"
            />
          </div>

          <!-- Role -->
          <div class="mb-8">
            <span class="mb-3 block text-sm font-semibold text-stone-700">
              Role
            </span>

            <div class="flex flex-wrap gap-6">
              <label
                for="teacher"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="teacher"
                  v-model="form.role"
                  type="radio"
                  name="role"
                  value="Teacher"
                  required
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#204a74] focus:ring-[#204a74]"
                />

                <span>Teacher</span>
              </label>

              <label
                for="student"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="student"
                  v-model="form.role"
                  type="radio"
                  name="role"
                  value="Student"
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#204a74] focus:ring-[#204a74]"
                />

                <span>Student</span>
              </label>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full rounded-lg bg-[#204a74] px-5 py-3 font-semibold text-white transition duration-200 hover:bg-[#183957] focus:outline-none focus:ring-4 focus:ring-[#204a74]/20"
          >
            Sign Up
          </button>

          <!-- Login Link -->
          <p class="mt-6 text-center text-sm text-stone-600">
            Already have an account?

            <router-link
              to="/login"
              class="font-semibold text-[#204a74] hover:underline"
            >
              Sign In
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import api from "../services/api";

export default {
  name: "Register",

  data() {
    return {
      form: {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        password_confirmation: "",
        gender: "",
        birthdate: "",
        role: "",
      },
    };
  },

  methods: {
    async register() {
      try {
        const response = await api.post("/register", this.form);

        console.log(response.data);

        alert("Register success");

        this.$router.push("/login");
      } catch (error) {
        console.log(error.response?.data);

        if (error.response?.status === 422) {
          alert(
            Object.values(error.response.data.errors)
              .flat()
              .join("\n")
          );
        } else {
          alert(
            error.response?.data?.message || "Register failed"
          );
        }
      }
    },
  },
};
</script>
```
