<template>
  <div class="container mt-5">

    <div class="card shadow mb-4">
      <div class="card-body text-center">
        <h2 class="text-primary">Student Dashboard</h2>
        <h5 class="mt-3">Welcome {{ student.firstname }} {{ student.lastname }}</h5>
      </div>
    </div>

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

            <tr v-for="(course,index) in courses" :key="course.id">
              <td>{{ index+1 }}</td>
              <td>{{ course.name }}</td>
              <td>{{ course.description }}</td>
              <td>{{ course.basemark }}</td>
              <td>
                <span class="badge bg-success">
                  {{ course.pivot.mark }}
                </span>
              </td>
            </tr>

            <tr v-if="courses.length==0">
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

  name:"StudentView",

  data(){
    return{

      student:{},

      courses:[]
    }
  },

  mounted(){

    this.getStudent();

    this.getCourses();

  },

  methods:{

    async getStudent(){

      const res = await api.get("/user");

      this.student = res.data;

    },

    async getCourses(){

      const res = await api.get("/student/courses");

      this.courses = res.data;

    }

  }

}
</script>

<style scoped>

.card{
    border-radius:15px;
}


</style>