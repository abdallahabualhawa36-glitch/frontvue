<template>
  <div class="min-h-screen bg-[#F6F4EF] py-10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

      <p
        class="mb-2 font-sans text-xs font-medium uppercase tracking-[0.25em] text-stone-700"
      >
        Teacher Dashboard
      </p>

      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="font-serif text-3xl font-bold text-stone-800 sm:text-4xl">
          Course Management
        </h1>

        <button
          type="button"
          class="inline-flex w-fit items-center gap-2 rounded-xl bg-orange-700 px-5 py-2.5 text-sm font-medium tracking-[0.1em] text-white transition hover:bg-orange-800"
          @click="logout"
        >
          <span class="inline-flex h-6 w-6 items-center justify-center text-2xl leading-none">
            ←
          </span>

          <span>Logout</span>
        </button>
      </div>

      <div class="border-b-2 border-stone-800"></div>

      <section class="mt-8 mb-8 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <div class="flex items-center justify-between px-6 py-4">
          <h2 class="font-serif text-2xl font-bold text-stone-700">
            {{ isEdit ? "Update Course" : "Add Course" }}
          </h2>

          <span
            class="font-mono text-xs uppercase tracking-[0.15em] text-stone-400"
          >
            {{ isEdit ? "Editing" : "New Entry" }}
          </span>
        </div>

        <div class="border-t border-stone-200"></div>

        <div class="p-6">
          <form
            class="space-y-5"
            @submit.prevent="isEdit ? updateCourse() : addCourse()"
          >
            <div>
              <label
                for="course-name"
                class="mb-2 block text-sm font-medium uppercase tracking-[0.08em] text-stone-700"
              >
                Course Name
              </label>

              <input
                id="course-name"
                v-model="form.name"
                type="text"
                required
                placeholder="e.g. Introduction to Algebra"
                class="w-full rounded-lg border border-stone-300 bg-stone-100 px-4 py-3 text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-green-800 focus:ring-2 focus:ring-green-800/20"
              />
            </div>

            <div>
              <label
                for="course-description"
                class="mb-2 block text-sm font-medium uppercase tracking-[0.08em] text-stone-700"
              >
                Description
              </label>

              <textarea
                id="course-description"
                v-model="form.description"
                rows="4"
                required
                placeholder="What this course covers"
                class="w-full resize-none rounded-lg border border-stone-300 bg-stone-100 px-4 py-3 text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-green-800 focus:ring-2 focus:ring-green-800/20"
              ></textarea>
            </div>

            <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
              <!-- Base Mark -->
              <div>
                <label
                  for="base-mark"
                  class="mb-2 block text-sm font-medium uppercase tracking-[0.08em] text-stone-700"
                >
                  Base Mark
                </label>

                <input
                  id="base-mark"
                  v-model="form.basemark"
                  type="number"
                  min="0"
                  max="100"
                  required
                  placeholder="e.g. 50"
                  class="w-full rounded-lg border border-stone-300 bg-stone-100 px-4 py-3 text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-green-800 focus:ring-2 focus:ring-green-800/20"
                />
              </div>

              <!-- Image -->
              <div>
                <label
                  for="course-image"
                  class="mb-2 block text-sm font-medium uppercase tracking-[0.08em] text-stone-700"
                >
                  Course Image
                </label>

                <input
                  id="course-image"
                  type="file"
                  accept="image/*"
                  class="block w-full cursor-pointer rounded-lg border border-stone-300 bg-stone-100 text-sm text-stone-700 file:mr-4 file:border-0 file:bg-stone-200 file:px-4 file:py-3 file:font-medium file:text-stone-700 hover:file:bg-stone-300"
                  @change="handleImage"
                />
              </div>
            </div>

            <div class="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                :disabled="isSaving"
                class="rounded-lg bg-green-900 px-5 py-2.5 font-serif font-medium uppercase tracking-[0.1em] text-stone-100 transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {{
                  isSaving
                    ? "Saving..."
                    : isEdit
                      ? "Update Course"
                      : "Add Course"
                }}
              </button>

              <button
                v-if="isEdit"
                type="button"
                class="rounded-lg border border-stone-400 bg-white px-5 py-2.5 font-medium text-stone-700 transition hover:bg-stone-100"
                @click="resetForm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>

      <!-- Courses -->
      <section class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <div class="flex items-center justify-between px-6 py-5">
          <h2 class="font-serif text-2xl font-bold text-stone-800">
            All Courses
          </h2>

          <span class="font-mono text-xs uppercase tracking-[0.15em] text-stone-400">
            {{ courses.length }} Courses
          </span>
        </div>

        <div class="border-t border-stone-200"></div>

        <div class="hidden overflow-x-auto lg:block">
          <table class="min-w-full table-fixed">
            <thead class="bg-stone-100">
              <tr class="border-b border-stone-200">
                <th class="w-[6%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  #
                </th>

                <th class="w-[18%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Name
                </th>

                <th class="w-[28%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Description
                </th>

                <th class="w-[10%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Base Mark
                </th>

                <th class="w-[13%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Image
                </th>

                <th class="w-[15%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Actions
                </th>

                <th class="w-[10%] px-4 py-4 text-center text-sm font-semibold text-stone-700">
                  Chat
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-stone-200">
              <tr
                v-for="(course, index) in courses"
                :key="course.id"
                class="transition hover:bg-stone-50"
              >
                <td class="px-4 py-5 text-center text-stone-600">
                  {{ index + 1 }}
                </td>

                <td class="px-4 py-5 text-center">
                  <p class="break-words font-semibold text-stone-800">
                    {{ course.name }}
                  </p>
                </td>

                <td class="px-4 py-5 text-center">
                  <p class="line-clamp-3 leading-6 text-stone-600">
                    {{ course.description }}
                  </p>
                </td>

                <td class="px-4 py-5 text-center">
                  <span
                    class="inline-flex min-w-12 justify-center rounded-full bg-stone-100 px-3 py-1 font-mono text-sm font-semibold text-stone-700"
                  >
                    {{ course.basemark }}
                  </span>
                </td>

                <!-- Image -->
                <td class="px-4 py-5 text-center">
                  <div class="flex justify-center">
                    <img
                      v-if="course.image && !failedImages[course.id]"
                      :src="courseImageUrl(course.image)"
                      class="h-20 w-28 rounded-lg border border-stone-200 object-cover shadow-sm"
                      alt="Course image"
                      @error="handleImageError(course.id)"
                    />

                    <div
                      v-else
                      class="flex h-20 w-28 items-center justify-center rounded-lg border border-dashed border-stone-300 bg-stone-100 px-2 text-center text-xs text-stone-500"
                    >
                      No Image
                    </div>
                  </div>
                </td>

                <!-- Actions -->
                <td class="px-4 py-5">
                  <div class="flex flex-col items-center gap-2">
                    <button
                      type="button"
                      class="w-32 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                      @click="openAssign(course)"
                    >
                      Students
                    </button>

                    <button
                      type="button"
                      class="w-32 rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
                      @click="editCourse(course)"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      class="w-32 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                      @click="deleteCourse(course.id)"
                    >
                      Delete
                    </button>
                  </div>
                </td>

                <!-- Chat -->
                <td class="px-4 py-5">
                  <div class="flex justify-center">
                    <router-link
                      :to="`/chat/${course.id}`"
                      class="w-24 rounded-lg bg-green-700 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-green-800"
                    >
                      Chat
                    </router-link>
                  </div>
                </td>
              </tr>

              <tr v-if="courses.length === 0">
                <td colspan="7" class="px-6 py-12 text-center text-stone-500">
                  No courses found
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="space-y-4 p-4 lg:hidden">
          <article
            v-for="(course, index) in courses"
            :key="course.id"
            class="rounded-xl border border-stone-200 bg-stone-50 p-4"
          >
            <div class="mb-4 flex items-start justify-between gap-4">
              <div>
                <p class="mb-1 font-mono text-xs text-stone-400">
                  COURSE #{{ index + 1 }}
                </p>

                <h3 class="font-serif text-xl font-bold text-stone-800">
                  {{ course.name }}
                </h3>
              </div>

              <span
                class="rounded-full bg-white px-3 py-1 font-mono text-sm font-semibold text-stone-700 shadow-sm"
              >
                {{ course.basemark }}
              </span>
            </div>

            <img
              v-if="course.image && !failedImages[course.id]"
              :src="courseImageUrl(course.image)"
              class="mb-4 h-44 w-full rounded-lg border border-stone-200 object-cover"
              alt="Course image"
              @error="handleImageError(course.id)"
            />

            <div
              v-else
              class="mb-4 flex h-44 w-full items-center justify-center rounded-lg border border-dashed border-stone-300 bg-white text-sm text-stone-500"
            >
              No Image
            </div>

            <p class="mb-5 leading-6 text-stone-600">
              {{ course.description }}
            </p>

            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                class="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white"
                @click="openAssign(course)"
              >
                Students
              </button>

              <button
                type="button"
                class="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white"
                @click="editCourse(course)"
              >
                Edit
              </button>

              <button
                type="button"
                class="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white"
                @click="deleteCourse(course.id)"
              >
                Delete
              </button>

              <router-link
                :to="`/chat/${course.id}`"
                class="rounded-lg bg-green-700 px-3 py-2 text-center text-sm font-medium text-white"
              >
                Chat
              </router-link>
            </div>
          </article>

          <div
            v-if="courses.length === 0"
            class="rounded-xl border border-dashed border-stone-300 py-12 text-center text-stone-500"
          >
            No courses found
          </div>
        </div>
      </section>
    </div>

    <div
      v-if="showAssignModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-8"
      @click.self="closeAssignModal"
    >
      <div class="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 class="font-serif text-xl font-semibold text-stone-800">
            Students

            <span v-if="selectedCourse">
              — {{ selectedCourse.name }}
            </span>
          </h2>

          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-full text-2xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-800"
            @click="closeAssignModal"
          >
            &times;
          </button>
        </div>

        <div class="max-h-[65vh] overflow-y-auto p-6">
          <div
            v-for="student in students"
            :key="student.id"
            class="mb-3 rounded-xl border border-stone-200 p-4 transition hover:border-green-700 hover:bg-stone-50"
          >
            <div class="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
              <div class="md:col-span-5">
                <label
                  :for="`student-${student.id}`"
                  class="flex cursor-pointer items-center gap-3"
                >
                  <input
                    :id="`student-${student.id}`"
                    v-model="selectedStudents"
                    type="checkbox"
                    :value="student.id"
                    class="h-5 w-5 cursor-pointer rounded border-stone-300 text-green-800 focus:ring-green-700"
                  />

                  <span class="font-medium text-stone-800">
                    {{ student.firstname }}
                    {{ student.lastname }}
                  </span>
                </label>
              </div>

              <div class="md:col-span-4">
                <input
                  v-model="student.mark"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Enter mark"
                  class="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 outline-none transition focus:border-green-800 focus:ring-2 focus:ring-green-800/20"
                />
              </div>

              <div class="md:col-span-3">
                <button
                  type="button"
                  :disabled="student.mark === '' || student.mark == null"
                  class="w-full rounded-lg bg-green-800 px-4 py-2.5 font-medium text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-stone-300"
                  @click="giveMark(student)"
                >
                  Save Mark
                </button>
              </div>
            </div>
          </div>

          <div
            v-if="students.length === 0"
            class="rounded-lg border border-stone-200 bg-stone-50 px-4 py-5 text-center text-stone-600"
          >
            No students found
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="flex flex-wrap justify-end gap-3 border-t border-stone-200 bg-stone-50 px-6 py-4">
          <button
            type="button"
            class="rounded-lg border border-stone-400 bg-white px-5 py-2.5 font-medium text-stone-700 transition hover:bg-stone-100"
            @click="closeAssignModal"
          >
            Close
          </button>

          <button
            type="button"
            :disabled="selectedStudents.length === 0 || isAssigning"
            class="rounded-lg bg-green-800 px-5 py-2.5 font-medium text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-stone-300"
            @click="assignStudents"
          >
            {{ isAssigning ? "Assigning..." : "Assign Selected Students" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "CourseManagement",

  data() {
    return {
      courses: [],
      students: [],
      selectedStudents: [],
      selectedCourse: null,

      isEdit: false,
      editId: null,
      showAssignModal: false,
      isSaving: false,
      isAssigning: false,

      failedImages: {},

      form: {
        name: "",
        description: "",
        basemark: "",
        image: null,
      },
    };
  },

  mounted() {
    this.getCourses();
  },

  methods: {
    async getCourses() {
      try {
        const response = await api.get("/course");

        this.courses = response.data;
        this.failedImages = {};
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    courseImageUrl(image) {
      if (!image) {
        return "";
      }

      if (
        image.startsWith("http://") ||
        image.startsWith("https://")
      ) {
        return image;
      }

      const cleanPath = image.replace(/^\/+/, "");

      if (cleanPath.startsWith("storage/")) {
        return `http://127.0.0.1:8000/${cleanPath}`;
      }

      return `http://127.0.0.1:8000/storage/${cleanPath}`;
    },

    handleImageError(courseId) {
      this.failedImages = {
        ...this.failedImages,
        [courseId]: true,
      };
    },

    handleImage(event) {
      this.form.image = event.target.files?.[0] ?? null;
    },

    createFormData() {
      const formData = new FormData();

      formData.append("name", this.form.name);
      formData.append("description", this.form.description);
      formData.append("basemark", this.form.basemark);

      if (this.form.image) {
        formData.append("image", this.form.image);
      }

      return formData;
    },

    async addCourse() {
      if (this.isSaving) {
        return;
      }

      this.isSaving = true;

      try {
        const formData = this.createFormData();

        await api.post("/course", formData);

        this.resetForm();
        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
        alert(error.response?.data?.message || "Failed to add course");
      } finally {
        this.isSaving = false;
      }
    },

    editCourse(course) {
      this.isEdit = true;
      this.editId = course.id;

      this.form = {
        name: course.name,
        description: course.description,
        basemark: course.basemark,
        image: null,
      };

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },

    async updateCourse() {
      if (!this.editId || this.isSaving) {
        return;
      }

      this.isSaving = true;

      try {
        const formData = this.createFormData();

        formData.append("_method", "PUT");

        await api.post(`/course/${this.editId}`, formData);

        this.resetForm();
        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
        alert(error.response?.data?.message || "Failed to update course");
      } finally {
        this.isSaving = false;
      }
    },

    async deleteCourse(id) {
      const confirmed = confirm(
        "Are you sure you want to delete this course?"
      );

      if (!confirmed) {
        return;
      }

      try {
        await api.delete(`/course/${id}`);

        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
        alert(error.response?.data?.message || "Failed to delete course");
      }
    },

    async openAssign(course) {
      try {
        this.selectedCourse = course;
        this.selectedStudents = [];

        const response = await api.get("/students");

        this.students = response.data.map((student) => ({
          ...student,
          mark: student.mark ?? "",
        }));

        this.showAssignModal = true;
      } catch (error) {
        console.log(error.response?.data);
        alert(error.response?.data?.message || "Failed to load students");
      }
    },

    closeAssignModal() {
      this.showAssignModal = false;
      this.selectedCourse = null;
      this.selectedStudents = [];
    },

    async assignStudents() {
      if (!this.selectedCourse) {
        return;
      }

      if (this.selectedStudents.length === 0) {
        alert("Please select at least one student.");
        return;
      }

      if (this.isAssigning) {
        return;
      }

      this.isAssigning = true;

      try {
        await api.post(
          `/course/${this.selectedCourse.id}/assign`,
          {
            students: this.selectedStudents,
          }
        );

        alert("Students assigned successfully");

        this.closeAssignModal();
      } catch (error) {
        console.log(error.response?.data);
        alert(
          error.response?.data?.message ||
          "Failed to assign students"
        );
      } finally {
        this.isAssigning = false;
      }
    },

    async giveMark(student) {
      if (!this.selectedCourse) {
        alert("No course selected.");
        return;
      }

      const mark = Number(student.mark);

      if (
        student.mark === "" ||
        student.mark == null ||
        Number.isNaN(mark) ||
        mark < 0 ||
        mark > 100
      ) {
        alert("Mark must be between 0 and 100.");
        return;
      }

      try {
        await api.put(
          `/course/${this.selectedCourse.id}/student/${student.id}/mark`,
          {
            mark,
          }
        );

        alert(
          `Mark saved successfully for ${student.firstname} ${student.lastname}`
        );
      } catch (error) {
        console.log(error.response?.data);
        alert(
          error.response?.data?.message ||
          "Failed to save mark"
        );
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

    resetForm() {
      this.isEdit = false;
      this.editId = null;

      this.form = {
        name: "",
        description: "",
        basemark: "",
        image: null,
      };

      const imageInput = document.getElementById("course-image");

      if (imageInput) {
        imageInput.value = "";
      }
    },
  },
};
</script>