<template>
  <form @submit.prevent="register" class="form">
    <div class="register-page container d-flex justify-content-center align-items-center min-vh-100">

      <div class="row register-box shadow-lg">

        <div class="col-lg-6 left-side text-white d-flex flex-column justify-content-center align-items-center">
          <h1>Educational <br> platform</h1>



        </div>

        <div class="col-lg-6 bg-white p-5">

          <h2 class="fw-bold mb-4">Register</h2>

          <div class="mb-3">
            <label class="form-label fw-semibold">First Name</label>
            <input v-model="form.firstname" type="text" class="form-control input-style"
              placeholder="Enter your First Name">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold">Last Name</label>
            <input v-model="form.lastname" type="text" class="form-control input-style"
              placeholder="Enter your Last Name">
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Email</label>
            <input v-model="form.email" type="email" class="form-control input-style" placeholder="Enter your email">
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Password</label>
            <input v-model="form.password" type="password" class="form-control input-style" placeholder="****">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold">Password Confirmation</label>
            <input v-model="form.password_confirmation" type="password" class="form-control input-style"
              placeholder="****">
          </div>

          <div class="mb-3">

            <label class="form-label fw-semibold d-block">
              Gender
            </label>

            <div class="form-check form-check-inline">

              <input v-model="form.gender" class="form-check-input" type="radio" name="gender" id="male" value="Male">

              <label class="form-check-label" for="male">
                Male
              </label>

            </div>

            <div class="form-check form-check-inline">

              <input v-model="form.gender" class="form-check-input" type="radio" name="gender" id="female"
                value="Female">

              <label class="form-check-label" for="female">
                Female
              </label>

            </div>

          </div>

          <div class="mb-4">

            <label class="form-label fw-semibold">
              Birth Date
            </label>

            <input v-model="form.birthdate" type="date" class="form-control input-style">

          </div>
          <div class="mb-4">

            <label class="form-label fw-semibold d-block">
              Role
            </label>

            <div class="form-check form-check-inline">
              <input class="form-check-input" type="radio" name="role" id="teacher" value="Teacher" v-model="form.role">

              <label class="form-check-label" for="teacher">
                Teacher
              </label>
            </div>

            <div class="form-check form-check-inline">
              <input class="form-check-input" type="radio" name="role" id="student" value="Student" v-model="form.role">

              <label class="form-check-label" for="student">
                Student
              </label>
            </div>

          </div>

          <button class="btn text-white w-100 py-2" style="background-color: #204a74;">
            Sign Up
          </button>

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
        role: ""
      }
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
          alert(error.response?.data?.message || "Register failed");
        }
      }
    }
  }
};

</script>
<style scoped>

.register-box {

  width: 950px;
  border-radius: 15px;
  overflow: hidden;
}
.left-side{

    background-color: #204a74 ;
    background-repeat: no-repeat;
    
    min-height:650px;
}

.input-style{

    border:none;
    border-bottom:2px solid #cfcfcf;
    border-radius:0;
    box-shadow:none;
}

.input-style:focus{

    border-bottom:2px solid #0dcaf0;
    box-shadow:none;
}

.btn{

    border-radius:8px;
}

a{

    text-decoration:none;}
</style>