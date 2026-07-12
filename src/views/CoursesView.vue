<template>
  <div class="container mt-5">
    <h3 class="mb-4">Course Management</h3>

    <div class="card mb-4">
      <div class="card-header bg-primary text-white">
        {{ isEdit ? 'Update Course' : 'Add Course' }}
      </div>

      <div class="card-body">
        <form @submit.prevent="isEdit ? updateCourse() : addCourse()">
          <div class="mb-3">
            <label class="form-label">Course Name</label>
            <input v-model="form.name" type="text" class="form-control">
          </div>

          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea v-model="form.description" class="form-control"></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">Base Mark</label>
            <input v-model="form.basemark" type="number" min="0" max="100" class="form-control">
          </div>

          <div class="mb-3">
            <label class="form-label">Image</label>
            <input @change="handleImage" type="file" class="form-control">
          </div>

          <button class="btn btn-success">
            {{ isEdit ? 'Update Course' : 'Add Course' }}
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
        <table class="table table-bordered text-center">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Base Mark</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(course, index) in courses" :key="course.id">
              <td>{{ index + 1 }}</td>
              <td>{{ course.name }}</td>
              <td>{{ course.description }}</td>
              <td>{{ course.basemark }}</td>
              <td>
                <img v-if="course.image" :src="`http://127.0.0.1:8000/storage/${course.image}`" width="70">
                <span v-else>No Image</span>
              </td>
              <td>
                <button class="btn btn-info btn-sm me-2" @click="openAssign(course)">
                  Students
                </button>

                <button class="btn btn-warning btn-sm me-2" @click="editCourse(course)">
                  Edit
                </button>

                <button class="btn btn-danger btn-sm" @click="deleteCourse(course.id)">
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="courses.length === 0">
              <td colspan="6">No courses found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <div class="modal fade" id="assignModal" tabindex="-1">

    <div class="modal-dialog">

      <div class="modal-content">

        <div class="modal-header">

          <h5 class="modal-title">
            Assign Students
          </h5>

          <button class="btn-close" data-bs-dismiss="modal">
          </button>

        </div>

        <div class="modal-body">

          <div v-for="student in students" :key="student.id" class="form-check mb-2">

            <input class="form-check-input" type="checkbox" :value="student.id" v-model="selectedStudents">

            <label class="form-check-label">

              {{ student.firstname }}
              {{ student.lastname }}

            </label>

          </div>

        </div>

        <div class="modal-footer">

          <button class="btn btn-secondary" data-bs-dismiss="modal">
            Close
          </button>

          <button class="btn btn-primary" @click="assignStudents">
            Save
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
      this.form.image = event.target.files[0];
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
        await api.delete('/course/${id}');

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

        this.students = response.data;

        const modalElement = document.getElementById("assignModal");
        const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

        modal.show();
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async assignStudents() {
      try {
        await api.post(
          `/course/${this.selectedCourse.id}/assign`,
          {
            students: this.selectedStudents,
          }
        );

        alert("Students assigned successfully");

        this.selectedStudents = [];

        const modal = bootstrap.Modal.getInstance(
          document.getElementById("assignModal")
        );

        modal?.hide();
      } catch (error) {
        console.log(error.response?.data);
        alert("Failed to assign students");
      }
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