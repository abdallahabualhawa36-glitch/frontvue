<template>
  <div class="container mt-5">
    <!-- Student information -->
    <div class="card shadow mb-4">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center">
          <h2 class="text-primary mb-0">Student Dashboard</h2>

          <button class="btn btn-danger" @click="logout">
            Logout
          </button>
        </div>

        <h5 class="text-center mt-3">
          Welcome {{ student.firstname }} {{ student.lastname }}
        </h5>
      </div>
    </div>

    <!-- Courses table -->
    <div class="card shadow mb-4">
      <div class="card-header bg-primary text-white">
        My Courses
      </div>

      <div class="card-body">
        <table class="table table-bordered table-hover text-center">
          <thead class="table-dark">
            <tr>
              <th>#</th>
              <th>Course Name</th>
              <th>Description</th>
              <th>Base Mark</th>
              <th>My Mark</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="(course, index) in courses"
              :key="course.id"
            >
              <td>{{ index + 1 }}</td>

              <td>{{ course.name }}</td>

              <td>{{ course.description }}</td>

              <td>{{ course.basemark }}</td>

              <td>
                <span class="badge bg-success">
                  {{ course.pivot?.mark ?? "Not marked" }}
                </span>
              </td>
            </tr>

            <tr v-if="courses.length === 0">
              <td colspan="5">
                No courses found
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Hobbies -->
    <div class="card shadow mb-4">
      <div class="card-header bg-success text-white">
        My Hobbies
      </div>

      <div class="card-body">
        <div
          v-if="successMessage"
          class="alert alert-success"
        >
          {{ successMessage }}
        </div>

        <div
          v-if="errorMessage"
          class="alert alert-danger"
        >
          {{ errorMessage }}
        </div>

        <div v-if="hobbies.length === 0">
          No hobbies found
        </div>

        <div class="row">
          <div
            v-for="hobby in hobbies"
            :key="hobby.id"
            class="col-md-3 col-sm-6 mb-3"
          >
            <div class="form-check border rounded p-3">
              <input
                :id="'hobby-' + hobby.id"
                v-model="selectedHobbies"
                :value="hobby.id"
                class="form-check-input"
                type="checkbox"
              />

              <label
                :for="'hobby-' + hobby.id"
                class="form-check-label ms-2"
              >
                {{ hobby.name }}
              </label>
            </div>
          </div>
        </div>

        <button
          class="btn btn-success mt-3"
          :disabled="savingHobbies"
          @click="saveHobbies"
        >
          {{ savingHobbies ? "Saving..." : "Save Hobbies" }}
        </button>
      </div>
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
        firstname: "",
        lastname: "",
      },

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
        const response = await api.get("/user");

        this.student = response.data;
      } catch (error) {
        console.log(error.response?.data);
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

        this.errorMessage = "Failed to load hobbies";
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

        this.successMessage = response.data.message;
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

        localStorage.removeItem("token");

        this.$router.push("/login");
      } catch (error) {
        console.log(error.response?.data);
      }
    },
  },
};
</script>