<template>
  <div class="login-page container d-flex justify-content-center align-items-center min-vh-100">

    <div class="row login-box shadow-lg">

      <div class="col-lg-6 left-side text-white d-flex flex-column justify-content-center align-items-center">

    
      </div>

      <div class="col-lg-6 bg-white p-5">

        <h2 class="fw-bold mb-4">Login</h2>


        <div class="mb-3">
          <label class="form-label fw-semibold">Email</label>
          <input type="email" class="form-control input-style" placeholder="Enter your email">
        </div>

        <div class="mb-3">
          <label class="form-label fw-semibold">Password</label>
          <input type="password" class="form-control input-style" placeholder="****">
        </div>

        <button class="btn text-white w-100 py-2" style="background-color: #204a74;">
          Sign Up
        </button>

      </div>

    </div>

  </div>


</template>
<script>
export default {
  name: "Login",
};
</script>
<style scoped>
.login-page {
  background: #204a74;
}

.login-box {

  width: 950px;
  border-radius: 15px;
  overflow: hidden;
}

</style>