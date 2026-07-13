<template>
  <nav class="navbar navbar-expand-lg navbar-dark custom-navbar py-4">
    <div class="container">

      <a class="navbar-brand fw-bold fs-3" href="#">
        E-Online.
      </a>

      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbar">

        <ul class="navbar-nav mx-auto gap-lg-3 text-center">
          <li class="nav-item">
            <a class="nav-link px-3 active-link" href="#">
              Home
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link px-3" href="#">
              Category
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link px-3" href="#">
              Courses
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link px-3" href="#">
              Blog
            </a>
          </li>
        </ul>

        <!-- Sign Up -->
        <div class="text-center mt-3 mt-lg-0">
          <a href="#" class="btn signup-btn px-4 py-2">
            Sign Up
          </a>
        </div>

      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "AppNavbar",
};
</script>

<style scoped>
.custom-navbar {
  min-height: 100px;
  background: linear-gradient(90deg, #34414a 0%, #101820 100%);
}

.navbar-brand {
  color: #ffffff;
  letter-spacing: 0.5px;
}

.navbar-brand:hover {
  color: #ffffff;
}

.nav-link {
  color: #ffffff;
  font-size: 15px;
  transition: 0.3s;
}

.nav-link:hover {
  color: #f6a21a;
}

.active-link {
  font-weight: 600;
}

.signup-btn {
  min-width: 105px;
  color: #ffffff;
  border: none;
  border-radius: 50rem;
  background: linear-gradient(180deg, #ffc167 0%, #ef8d00 100%);
  box-shadow: 0 8px 20px rgba(239, 141, 0, 0.25);
  transition: 0.3s;
}

.signup-btn:hover {
  color: #ffffff;
  transform: translateY(-2px);
  background: linear-gradient(180deg, #ffd084 0%, #ff9800 100%);
}

@media (max-width: 991px) {
  .custom-navbar {
    min-height: auto;
  }

  .navbar-collapse {
    padding-top: 20px;
  }

  .signup-btn {
    width: 100%;
  }
}
</style>