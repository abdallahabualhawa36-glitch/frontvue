<template>
  <div class="container mt-5">

    <h2 class="mb-4">Courses CRUD</h2>

    <div class="card mb-4">
      <div class="card-header bg-primary text-white">
        Add Course
      </div>

      <div class="card-body">
        <form @submit.prevent="addCourse">

          <div class="mb-3">
            <label class="form-label">Course Name</label>
            <input
              type="text"
              class="form-control"
              v-model="form.name"
            >
          </div>

          <div class="mb-3">
            <label class="form-label">Base Mark</label>
            <input
              type="number"
              class="form-control"
              v-model="form.basemark"
            >
          </div>

          <div class="mb-3">
            <label class="form-label">Image</label>
            <input
              type="file"
              class="form-control"
              @change="handleImage"
            >
          </div>

          <button class="btn btn-success">
            Add Course
          </button>

        </form>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'CoursesView',

  data() {
    return {
      form: {
        name: '',
        basemark: '',
        image: null
      }
    }
  },

  methods: {
    handleImage(event) {
      this.form.image = event.target.files[0]
    },

    addCourse() {
      console.log(this.form)
    }
  }
}
</script>