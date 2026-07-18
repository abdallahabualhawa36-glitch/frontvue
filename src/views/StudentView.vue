<template>
  <div class="min-h-screen bg-[#F6F4EF] py-10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

      <!-- Student Header -->
      <section class="mb-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div
          class="flex flex-col gap-5 border-b border-stone-200 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="mb-2 font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#3F5D4E]">
              Student Dashboard
            </p>

            <h1 class="font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
              My Learning Space
            </h1>
          </div>

          <button type="button"
            class="inline-flex w-fit items-center gap-2 rounded-xl bg-[#C76A4D] px-5 py-2.5 text-sm font-medium uppercase tracking-[0.08em] text-white transition hover:bg-[#AD583F]"
            @click="logout">
            <span class="text-lg leading-none">←</span>
            Logout
          </button>
        </div>

        <div class="px-6 py-5">
          <p class="text-center text-lg text-stone-600">
            Welcome
            <span class="font-semibold text-[#2A4034]">
              {{ student.firstname }} {{ student.lastname }}
            </span>
          </p>
        </div>
      </section>
      <!-- Student Profile -->
      <section class="mb-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <!-- Profile Header -->
        <div class="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
              Personal Information
            </p>

            <h2 class="font-serif text-2xl font-semibold text-[#1F2421]">
              My Profile
            </h2>

            <p class="mt-1 text-sm text-stone-500">
              Manage your personal and account information.
            </p>
          </div>

          <div
            class="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3EF] font-serif text-2xl font-semibold uppercase text-[#2A4034]">
            {{ profileForm.firstname?.charAt(0) }}
            {{ profileForm.lastname?.charAt(0) }}
          </div>
        </div>

        <div class="border-t border-stone-200"></div>

        <form class="p-6" @submit.prevent="updateProfile">
          <!-- Success Message -->
          <div v-if="profileSuccessMessage"
            class="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
            {{ profileSuccessMessage }}
          </div>

          <!-- General Error -->
          <div v-if="profileErrorMessage"
            class="mb-6 rounded-xl border border-[#C76A4D]/40 bg-[#FDF2EF] px-4 py-3 text-sm font-medium text-[#9E4C34]">
            {{ profileErrorMessage }}
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <!-- First Name -->
            <div>
              <label for="firstname" class="mb-2 block text-sm font-semibold text-stone-700">
                First Name
              </label>

              <input id="firstname" v-model="profileForm.firstname" type="text" placeholder="Enter your first name"
                :class="[
                  'w-full rounded-xl border bg-[#F6F4EF] px-4 py-3 text-[#1F2421] outline-none transition placeholder:text-stone-400 focus:bg-white',
                  profileErrors.firstname
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                    : 'border-stone-200 focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/10',
                ]" />

              <p v-if="profileErrors.firstname" class="mt-2 text-sm text-red-600">
                {{ profileErrors.firstname[0] }}
              </p>
            </div>

            <!-- Last Name -->
            <div>
              <label for="lastname" class="mb-2 block text-sm font-semibold text-stone-700">
                Last Name
              </label>

              <input id="lastname" v-model="profileForm.lastname" type="text" placeholder="Enter your last name" :class="[
                'w-full rounded-xl border bg-[#F6F4EF] px-4 py-3 text-[#1F2421] outline-none transition placeholder:text-stone-400 focus:bg-white',
                profileErrors.lastname
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-stone-200 focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/10',
              ]" />

              <p v-if="profileErrors.lastname" class="mt-2 text-sm text-red-600">
                {{ profileErrors.lastname[0] }}
              </p>
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="mb-2 block text-sm font-semibold text-stone-700">
                Email Address
              </label>

              <input id="email" v-model="profileForm.email" type="email" placeholder="student@example.com" :class="[
                'w-full rounded-xl border bg-[#F6F4EF] px-4 py-3 text-[#1F2421] outline-none transition placeholder:text-stone-400 focus:bg-white',
                profileErrors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-stone-200 focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/10',
              ]" />

              <p v-if="profileErrors.email" class="mt-2 text-sm text-red-600">
                {{ profileErrors.email[0] }}
              </p>
            </div>

            <!-- Birthdate -->
            <div>
              <label for="birthdate" class="mb-2 block text-sm font-semibold text-stone-700">
                Birthdate
              </label>

              <input id="birthdate" v-model="profileForm.birthdate" type="date" :class="[
                'w-full rounded-xl border bg-[#F6F4EF] px-4 py-3 text-[#1F2421] outline-none transition focus:bg-white',
                profileErrors.birthdate
                  ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-stone-200 focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/10',
              ]" />

              <p v-if="profileErrors.birthdate" class="mt-2 text-sm text-red-600">
                {{ profileErrors.birthdate[0] }}
              </p>
            </div>

            <!-- Gender -->
            <div class="md:col-span-2">
              <label class="mb-3 block text-sm font-semibold text-stone-700">
                Gender
              </label>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label :class="[
                  'flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition',
                  profileForm.gender === 'male'
                    ? 'border-[#3F5D4E] bg-[#EEF3EF]'
                    : 'border-stone-200 bg-[#F6F4EF] hover:border-[#3F5D4E]',
                ]">
                  <input v-model="profileForm.gender" type="radio" value="male"
                    class="h-5 w-5 border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]" />

                  <div>
                    <p class="font-semibold text-stone-700">
                      Male
                    </p>

                    <p class="text-xs text-stone-500">
                      Select male as your gender
                    </p>
                  </div>
                </label>

                <label :class="[
                  'flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition',
                  profileForm.gender === 'female'
                    ? 'border-[#3F5D4E] bg-[#EEF3EF]'
                    : 'border-stone-200 bg-[#F6F4EF] hover:border-[#3F5D4E]',
                ]">
                  <input v-model="profileForm.gender" type="radio" value="female"
                    class="h-5 w-5 border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]" />

                  <div>
                    <p class="font-semibold text-stone-700">
                      Female
                    </p>

                    <p class="text-xs text-stone-500">
                      Select female as your gender
                    </p>
                  </div>
                </label>
              </div>

              <p v-if="profileErrors.gender" class="mt-2 text-sm text-red-600">
                {{ profileErrors.gender[0] }}
              </p>
            </div>
          </div>

          <!-- Profile Information -->
          <div class="mt-7 grid grid-cols-1 gap-4 rounded-xl border border-stone-200 bg-[#F6F4EF] p-5 sm:grid-cols-2">
            <div>
              <p class="font-mono text-xs uppercase tracking-[0.15em] text-stone-400">
                Account Type
              </p>

              <p class="mt-1 font-semibold capitalize text-[#2A4034]">
                {{ student.role || "Student" }}
              </p>
            </div>

            <div>
              <p class="font-mono text-xs uppercase tracking-[0.15em] text-stone-400">
                Student ID
              </p>

              <p class="mt-1 font-semibold text-[#2A4034]">
                #{{ student.id || "—" }}
              </p>
            </div>
          </div>

          <!-- Buttons -->
          <div class="mt-7 flex flex-col gap-3 border-t border-stone-200 pt-6 sm:flex-row sm:justify-end">
            <button type="button"
              class="rounded-xl border border-stone-300 px-6 py-3 font-mono text-sm font-medium uppercase tracking-[0.08em] text-stone-700 transition hover:bg-stone-50"
              @click="resetProfileForm">
              Cancel Changes
            </button>

            <button type="submit" :disabled="savingProfile"
              class="rounded-xl bg-[#2A4034] px-6 py-3 font-mono text-sm font-medium uppercase tracking-[0.08em] text-white transition hover:bg-[#1F3027] disabled:cursor-not-allowed disabled:opacity-60">
              {{ savingProfile ? "Saving..." : "Save Profile" }}
            </button>
          </div>
        </form>
      </section>

      <!-- Courses -->
      <section class="mb-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div class="flex items-center justify-between px-6 py-5">
          <div>
            <p class="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
              Enrolled
            </p>

            <h2 class="font-serif text-2xl font-semibold text-[#1F2421]">
              My Courses
            </h2>
          </div>

          <span class="rounded-full bg-[#F6F4EF] px-3 py-1 font-mono text-xs font-medium text-stone-600">
            {{ courses.length }} Courses
          </span>
        </div>

        <div class="border-t border-stone-200"></div>

        <!-- Desktop Table -->
        <div class="hidden overflow-x-auto lg:block">
          <table class="min-w-full">
            <thead class="bg-[#F6F4EF]">
              <tr class="border-b border-stone-200">
                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  #
                </th>

                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  Course Name
                </th>

                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  Description
                </th>

                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  Base Mark
                </th>

                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  My Mark
                </th>

                <th class="px-5 py-4 text-center text-sm font-semibold text-stone-700">
                  Chat
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-stone-200">
              <tr v-for="(course, index) in courses" :key="course.id" class="transition hover:bg-stone-50">
                <td class="px-5 py-5 text-center text-stone-600">
                  {{ index + 1 }}
                </td>

                <td class="px-5 py-5 text-center">
                  <span class="font-semibold text-[#1F2421]">
                    {{ course.name }}
                  </span>
                </td>

                <td class="max-w-md px-5 py-5 text-center leading-6 text-stone-600">
                  {{ course.description }}
                </td>

                <td class="px-5 py-5 text-center">
                  <span
                    class="inline-flex min-w-12 justify-center rounded-full bg-stone-100 px-3 py-1 font-mono text-sm font-semibold text-stone-700">
                    {{ course.basemark }}
                  </span>
                </td>

                <td class="px-5 py-5 text-center">
                  <span v-if="course.pivot?.mark !== null && course.pivot?.mark !== undefined"
                    class="inline-flex min-w-20 justify-center rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                    {{ course.pivot.mark }}
                  </span>

                  <span v-else
                    class="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                    Not marked
                  </span>
                </td>

                <td class="px-5 py-5 text-center">
                  <router-link :to="`/chat/${course.id}`"
                    class="inline-flex rounded-lg bg-[#2A4034] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1F3027]">
                    Chat With Teacher
                  </router-link>
                </td>
              </tr>

              <tr v-if="courses.length === 0">
                <td colspan="6" class="px-6 py-12 text-center text-stone-500">
                  No courses found
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="space-y-4 p-4 lg:hidden">
          <article v-for="(course, index) in courses" :key="course.id"
            class="rounded-xl border border-stone-200 bg-[#F6F4EF] p-5">
            <div class="mb-4 flex items-start justify-between gap-4">
              <div>
                <p class="font-mono text-xs text-stone-400">
                  COURSE #{{ index + 1 }}
                </p>

                <h3 class="mt-1 font-serif text-xl font-semibold text-[#1F2421]">
                  {{ course.name }}
                </h3>
              </div>

              <span class="rounded-full bg-white px-3 py-1 font-mono text-sm font-semibold text-stone-700 shadow-sm">
                {{ course.basemark }}
              </span>
            </div>

            <p class="mb-5 leading-6 text-stone-600">
              {{ course.description }}
            </p>

            <div class="mb-4 flex items-center justify-between">
              <span class="text-sm font-medium text-stone-500">
                My Mark
              </span>

              <span v-if="course.pivot?.mark !== null && course.pivot?.mark !== undefined"
                class="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                {{ course.pivot.mark }}
              </span>

              <span v-else class="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                Not marked
              </span>
            </div>

            <router-link :to="`/chat/${course.id}`"
              class="block w-full rounded-lg bg-[#2A4034] px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-[#1F3027]">
              Chat With Teacher
            </router-link>
          </article>

          <div v-if="courses.length === 0"
            class="rounded-xl border border-dashed border-stone-300 py-12 text-center text-stone-500">
            No courses found
          </div>
        </div>
      </section>

      <!-- Hobbies -->
      <section class="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div class="px-6 py-5">
          <p class="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
            Personal Interests
          </p>

          <h2 class="font-serif text-2xl font-semibold text-[#1F2421]">
            My Hobbies
          </h2>
        </div>

        <div class="border-t border-stone-200"></div>

        <div class="p-6">
          <!-- Success Message -->
          <div v-if="successMessage"
            class="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
            {{ successMessage }}
          </div>

          <!-- Error Message -->
          <div v-if="errorMessage"
            class="mb-5 rounded-lg border border-[#C76A4D]/40 bg-[#FDF2EF] px-4 py-3 text-sm font-medium text-[#9E4C34]">
            {{ errorMessage }}
          </div>

          <div v-if="hobbies.length === 0"
            class="rounded-xl border border-dashed border-stone-300 py-10 text-center text-stone-500">
            No hobbies found
          </div>

          <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <label v-for="hobby in hobbies" :key="hobby.id" :for="`hobby-${hobby.id}`" :class="[
              'flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition',
              selectedHobbies.includes(hobby.id)
                ? 'border-[#3F5D4E] bg-[#EEF3EF]'
                : 'border-stone-200 bg-[#F6F4EF] hover:border-[#3F5D4E]',
            ]">
              <input :id="`hobby-${hobby.id}`" v-model="selectedHobbies" :value="hobby.id" type="checkbox"
                class="h-5 w-5 cursor-pointer rounded border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]" />

              <span class="font-medium text-stone-700">
                {{ hobby.name }}
              </span>
            </label>
          </div>

          <button type="button" :disabled="savingHobbies"
            class="mt-6 rounded-lg bg-[#2A4034] px-5 py-3 font-mono text-sm font-medium uppercase tracking-[0.08em] text-white transition hover:bg-[#1F3027] disabled:cursor-not-allowed disabled:opacity-60"
            @click="saveHobbies">
            {{ savingHobbies ? "Saving..." : "Save Hobbies" }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "StudentView",

 data() {
  return {
    student: {
      id: null,
      firstname: "",
      lastname: "",
      email: "",
      gender: "",
      birthdate: "",
      role: "",
    },

    profileForm: {
      firstname: "",
      lastname: "",
      email: "",
      gender: "",
      birthdate: "",
    },

    profileErrors: {},
    profileSuccessMessage: "",
    profileErrorMessage: "",
    savingProfile: false,

    courses: [],
    hobbies: [],
    selectedHobbies: [],

    successMessage: "",
    errorMessage: "",
    savingHobbies: false,
  };
},

  mounted() {
    this.getStudent();
    this.getCourses();
    this.getHobbies();
    this.getStudentHobbies();
  },

  methods: {
 async getStudent() {
  try {
    const response = await api.get("/profile");

    this.student = response.data;

    this.fillProfileForm();
  } catch (error) {
    console.log(error.response?.data);

    this.profileErrorMessage =
      error.response?.data?.message ||
      "Failed to load profile information.";
  }
},

    async getCourses() {
      try {
        const response = await api.get("/student/courses");

        this.courses = response.data;
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async getHobbies() {
      try {
        const response = await api.get("/hobbies");

        this.hobbies = response.data;
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          error.response?.data?.message ||
          "Failed to load hobbies";
      }
    },

    async getStudentHobbies() {
      try {
        const response = await api.get("/student/hobbies");

        this.selectedHobbies = response.data;
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async saveHobbies() {
      this.successMessage = "";
      this.errorMessage = "";
      this.savingHobbies = true;

      try {
        const response = await api.post("/student/hobbies", {
          hobbies: this.selectedHobbies,
        });

        this.successMessage =
          response.data.message ||
          "Hobbies saved successfully.";
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          error.response?.data?.message ||
          "Failed to save hobbies";
      } finally {
        this.savingHobbies = false;
      }
    },

    async logout() {
      try {
        await api.post("/logout");
      } catch (error) {
        console.log(error.response?.data);
      } finally {
        localStorage.removeItem("token");
        this.$router.push("/login");
      }
    },
    fillProfileForm() {
  this.profileForm = {
    firstname: this.student.firstname || "",
    lastname: this.student.lastname || "",
    email: this.student.email || "",
    gender: this.student.gender || "",
    birthdate: this.student.birthdate
      ? this.student.birthdate.substring(0, 10)
      : "",
  };
},

resetProfileForm() {
  this.fillProfileForm();

  this.profileErrors = {};
  this.profileSuccessMessage = "";
  this.profileErrorMessage = "";
},

async updateProfile() {
  this.profileErrors = {};
  this.profileSuccessMessage = "";
  this.profileErrorMessage = "";
  this.savingProfile = true;

  try {
    const response = await api.put("/profile", this.profileForm);

    this.student = response.data.user;

    this.fillProfileForm();

    this.profileSuccessMessage =
      response.data.message ||
      "Profile updated successfully.";
  } catch (error) {
    console.log(error.response?.data);

    if (error.response?.status === 422) {
      this.profileErrors =
        error.response.data.errors || {};
    }

    this.profileErrorMessage =
      error.response?.data?.message ||
      "Failed to update profile.";
  } finally {
    this.savingProfile = false;
  }
},
  },
};
</script>