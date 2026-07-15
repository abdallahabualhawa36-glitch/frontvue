<template>
  <div class="container mt-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="mb-0">Course Management</h3>

      <button class="btn btn-danger" @click="logout">
        Logout
      </button>
    </div>

    <div class="card mb-4">
      <div class="card-header bg-primary text-white">
        {{ isEdit ? "Update Course" : "Add Course" }}
      </div>

      <div class="card-body">
        <form @submit.prevent="isEdit ? updateCourse() : addCourse()">
          <div class="mb-3">
            <label class="form-label">Course Name</label>

            <input v-model="form.name" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Description</label>

            <textarea v-model="form.description" class="form-control" required></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">Base Mark</label>

            <input v-model="form.basemark" type="number" min="0" max="100" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Image</label>

            <input @change="handleImage" type="file" class="form-control" />
          </div>

          <button type="submit" class="btn btn-success">
            {{ isEdit ? "Update Course" : "Add Course" }}
          </button>

          <button v-if="isEdit" type="button" class="btn btn-secondary ms-2" @click="resetForm">
            Cancel
          </button>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-header bg-dark text-white">
        All Courses
      </div>

      <div class="card-body">
        <table class="table table-bordered text-center align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Base Mark</th>
              <th>Image</th>
              <th>Actions</th>
              <th>Chat</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(course, index) in courses" :key="course.id">
              <td>{{ index + 1 }}</td>

              <td>{{ course.name }}</td>

              <td>{{ course.description }}</td>

              <td>{{ course.basemark }}</td>

              <td>
                <img v-if="course.image" :src="`http://127.0.0.1:8000/storage/${course.image}`" width="70"
                  alt="Course image" />

                <span v-else>
                  No Image
                </span>
              </td>

              <td>
                <button type="button" class="btn btn-info btn-sm me-2" @click="openAssign(course)">
                  Students
                </button>

                <button type="button" class="btn btn-warning btn-sm me-2" @click="editCourse(course)">
                  Edit
                </button>

                <button type="button" class="btn btn-danger btn-sm" @click="deleteCourse(course.id)">
                  Delete
                </button>
              </td>
              <td>
                <router-link :to="`/chat/${course.id}`" class="btn btn-success btn-sm">
                  Chat
                </router-link>
              </td>
            </tr>

            <tr v-if="courses.length === 0">
              <td colspan="7">
                No courses found
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div id="assignModal" class="modal fade" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            Students

            <span v-if="selectedCourse">
              - {{ selectedCourse.name }}
            </span>
          </h5>

          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>

        <div class="modal-body">
          <div v-for="student in students" :key="student.id" class="border rounded p-3 mb-3">
            <div class="row align-items-center">
              <div class="col-md-5">
                <div class="form-check">
                  <input :id="`student-${student.id}`" v-model="selectedStudents" class="form-check-input"
                    type="checkbox" :value="student.id" />

                  <label class="form-check-label" :for="`student-${student.id}`">
                    {{ student.firstname }}
                    {{ student.lastname }}
                  </label>
                </div>
              </div>

              <div class="col-md-4 mt-2 mt-md-0">
                <input v-model="student.mark" type="number" min="0" max="100" class="form-control"
                  placeholder="Enter mark" />
              </div>

              <div class="col-md-3 mt-2 mt-md-0">
                <button type="button" class="btn btn-success w-100"
                  :disabled="student.mark === '' || student.mark == null" @click="giveMark(student)">
                  Save Mark
                </button>
              </div>
            </div>
          </div>

          <div v-if="students.length === 0" class="alert alert-info text-center">
            No students found
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
            Close
          </button>

          <button type="button" class="btn btn-primary" :disabled="selectedStudents.length === 0"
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
import * as bootstrap from "bootstrap";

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

        this.students = response.data.map((student) => {
          return {
            ...student,
            mark: student.mark ?? "",
          };
        });

        const modalElement = document.getElementById("assignModal");

        const modal =
          bootstrap.Modal.getOrCreateInstance(modalElement);

        modal.show();
      } catch (error) {
        console.log(error.response?.data);
      }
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