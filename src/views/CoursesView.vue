<template>
  <div class="min-h-screen bg-stone-100 py-10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h6 class="font-sans uppercase tracking-[0.25em] text-xs font-medium text-stone-700">Teacher Dashboard</h6>
      <!-- Page Header -->
      <div class="mb-6 flex items-center justify-between">
        <h3 class="text-3xl font-bold text-gray-800 font-serif  ">
          Course Management

        </h3>

        <button type="button"
          class="bg-orange-700 text-white flex items-center gap-2  rounded-xl px-5 py-2.5 text-sm font-medium tracking-[0.1em]"
          @click="logout">
          <span class="inline-flex items-center justify-center w-6 h-6 text-2xl">
            ←
          </span>
          <span>Logout</span>
        </button>
      </div>
      <hr>

      <!-- Add / Update Course Card -->
      <div class="mb-8 overflow-hidden rounded-xl bg-white shadow-md mt-8 ">
        <div class="px-6 py-4 text-2xl font-serif text-dark text-stone-700 font-bold">
          {{ isEdit ? "Update Course" : "Add Course" }}
        </div>
        <hr>

        <div class="p-6">
          <form class="space-y-5" @submit.prevent="isEdit ? updateCourse() : addCourse()">
            <div>
              <label class="mb-2 block font-medium text-stone-700 uppercase">
                Course Name
              </label>

              <input v-model="form.name" type="text" required
                class="bg-stone-100 w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-green-800 focus:ring-2 focus:ring-green-800" placeholder="e.g. Introduction to Algebra"/>
            </div>

            <!-- Description -->
            <div>
              <label class="uppercase mb-2 block font-medium text-stone-700">
                Description
              </label>

              <textarea v-model="form.description" rows="4" required
                class="bg-stone-100 w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200" placeholder="What this course covers"></textarea>
            </div>

            <!-- Base Mark -->
            <div>
              <label class="uppercase mb-2 block font-medium text-stone-700">
                Base Mark
              </label>

              <input v-model="form.basemark" type="number" min="0" max="100" required
                class=" bg-stone-100 w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200" placeholder="e.g. 50" />
            </div>

            <!-- Image -->
            <div>
              <label class="uppercase mb-2 block font-medium text-stone-700">
                Course Image
              </label>

              <input type="file" accept="image/*"
                class="bg-stone-100 block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-sm text-gray-700 file:mr-4 file:border-0 file:bg-gray-100 file:px-4 file:py-2.5 file:font-medium file:text-gray-700 hover:file:bg-gray-200"
                @change="handleImage" />
            </div>

            <!-- Form Buttons -->
            <div class="flex flex-wrap gap-3">
              <button type="submit"
                class="rounded-lg bg-green-900 px-5 py-2.5 font-medium text-stone-100 transition hover:bg-green-700 font-serif uppercase tracking-[0.1em]">
                {{ isEdit ? "Update Course" : "Add Course" }}
              </button>

              <button v-if="isEdit" type="button"
                class="rounded-lg bg-gray-500 px-5 py-2.5 font-medium text-white transition hover:bg-gray-600"
                @click="resetForm">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Courses Card -->
      <div class="overflow-hidden rounded-xl bg-white shadow-md">
        <div class=" px-6 py-4 text-lg font-semibold text-dark">
          All Courses
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-100">
              <tr>
                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  #
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Name
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Description
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Base Mark
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Image
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Actions
                </th>

                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Chat
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-gray-200 bg-white">
              <tr v-for="(course, index) in courses" :key="course.id" class="transition hover:bg-gray-50">
                <td class="whitespace-nowrap px-4 py-4 text-center text-gray-700">
                  {{ index + 1 }}
                </td>

                <td class="whitespace-nowrap px-4 py-4 text-center font-medium text-gray-800">
                  {{ course.name }}
                </td>

                <td class="min-w-64 px-4 py-4 text-center text-gray-600">
                  {{ course.description }}
                </td>

                <td class="whitespace-nowrap px-4 py-4 text-center text-gray-700">
                  {{ course.basemark }}
                </td>

                <td class="whitespace-nowrap px-4 py-4 text-center">
                  <img v-if="course.image" :src="`http://127.0.0.1:8000/storage/${course.image}`"
                    class="mx-auto h-16 w-20 rounded-lg object-cover shadow-sm" alt="Course image" />

                  <span v-else class="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-500">
                    No Image
                  </span>
                </td>

                <td class="px-4 py-4 text-center">
                  <div class="flex flex-wrap justify-center gap-2">
                    <button type="button"
                      class="rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                      @click="openAssign(course)">
                      Students
                    </button>

                    <button type="button"
                      class="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-yellow-600"
                      @click="editCourse(course)">
                      Edit
                    </button>

                    <button type="button"
                      class="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                      @click="deleteCourse(course.id)">
                      Delete
                    </button>
                  </div>
                </td>

                <td class="whitespace-nowrap px-4 py-4 text-center">
                  <router-link :to="`/chat/${course.id}`"
                    class="inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700">
                    Chat
                  </router-link>
                </td>
              </tr>

              <tr v-if="courses.length === 0">
                <td colspan="7" class="px-6 py-10 text-center text-gray-500">
                  No courses found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Assign Students Modal -->
    <div v-if="showAssignModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-8"
      @click.self="closeAssignModal">
      <div class="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl">

        <!-- Modal Header -->
        <div class="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h5 class="text-xl font-semibold text-gray-800">
            Students

            <span v-if="selectedCourse">
              - {{ selectedCourse.name }}
            </span>
          </h5>

          <button type="button"
            class="flex h-9 w-9 items-center justify-center rounded-full text-2xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
            @click="closeAssignModal">
            &times;
          </button>
        </div>

        <!-- Modal Body -->
        <div class="max-h-[65vh] overflow-y-auto p-6">
          <div v-for="student in students" :key="student.id"
            class="mb-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30">
            <div class="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
              <!-- Student Checkbox -->
              <div class="md:col-span-5">
                <label :for="`student-${student.id}`" class="flex cursor-pointer items-center gap-3">
                  <input :id="`student-${student.id}`" v-model="selectedStudents" type="checkbox" :value="student.id"
                    class="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500" />

                  <span class="font-medium text-gray-800">
                    {{ student.firstname }}
                    {{ student.lastname }}
                  </span>
                </label>
              </div>

              <!-- Student Mark -->
              <div class="md:col-span-4">
                <input v-model="student.mark" type="number" min="0" max="100" placeholder="Enter mark"
                  class="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />
              </div>

              <!-- Save Mark -->
              <div class="md:col-span-3">
                <button type="button" :disabled="student.mark === '' || student.mark == null"
                  class="w-full rounded-lg bg-green-600 px-4 py-2.5 font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  @click="giveMark(student)">
                  Save Mark
                </button>
              </div>
            </div>
          </div>

          <div v-if="students.length === 0"
            class="rounded-lg border border-blue-200 bg-blue-50 px-4 py-4 text-center text-blue-700">
            No students found
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="flex flex-wrap justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
          <button type="button"
            class="rounded-lg bg-gray-500 px-5 py-2.5 font-medium text-white transition hover:bg-gray-600"
            @click="closeAssignModal">
            Close
          </button>

          <button type="button" :disabled="selectedStudents.length === 0"
            class="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            @click="assignStudents">
            Assign Selected Students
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
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    handleImage(event) {
      this.form.image = event.target.files[0] ?? null;
    },

    async addCourse() {
      const formData = this.createFormData();

      try {
        const response = await api.post("/course", formData);

        console.log(response.data);

        this.resetForm();
        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    editCourse(course) {
      this.isEdit = true;
      this.editId = course.id;

      this.form.name = course.name;
      this.form.description = course.description;
      this.form.basemark = course.basemark;
      this.form.image = null;

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },

    async updateCourse() {
      const formData = this.createFormData();

      formData.append("_method", "PUT");

      try {
        await api.post(`/course/${this.editId}`, formData);

        this.resetForm();
        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async deleteCourse(id) {
      const confirmed = confirm("Are you sure?");

      if (!confirmed) {
        return;
      }

      try {
        await api.delete(`/course/${id}`);

        await this.getCourses();
      } catch (error) {
        console.log(error.response?.data);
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
      }
    },
    closeAssignModal() {
      this.showAssignModal = false;
      this.selectedCourse = null;
    },

    async assignStudents() {
      if (!this.selectedCourse) {
        return;
      }

      if (this.selectedStudents.length === 0) {
        alert("Please select at least one student.");
        return;
      }

      try {
        await api.post(
          `/course/${this.selectedCourse.id}/assign`,
          {
            students: this.selectedStudents,
          }
        );

        alert("Students assigned successfully");

        this.selectedStudents = [];

        const modalElement =
          document.getElementById("assignModal");

        const modal =
          bootstrap.Modal.getInstance(modalElement);

        modal?.hide();
      } catch (error) {
        console.log(error.response?.data);
        alert("Failed to assign students");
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
            mark: mark,
          }
        );

        alert(
          `Mark saved successfully for ${student.firstname} ${student.lastname}`
        );
      } catch (error) {
        console.log(error.response?.data);
        alert("Failed to save mark");
      }
    },

    createFormData() {
      const formData = new FormData();

      formData.append("name", this.form.name);
      formData.append(
        "description",
        this.form.description
      );
      formData.append(
        "basemark",
        this.form.basemark
      );

      if (this.form.image) {
        formData.append("image", this.form.image);
      }

      return formData;
    },
    async logout() {
      try {
        await api.post("/logout");

        localStorage.removeItem("token");

        this.$router.push("/login");
      } catch (error) {
        console.log(error.response?.data);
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
    },
  },
};
</script>
<style scoped>
body {
  background-color: red;
}
</style>