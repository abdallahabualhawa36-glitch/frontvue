<template>
  <div class="container mt-5">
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
    <div class="card shadow">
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
            <tr v-for="(course, index) in courses" :key="course.id">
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
    };
  },

  mounted() {
    this.getStudent();
    this.getCourses();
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