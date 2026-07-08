import { createRouter, createWebHistory } from "vue-router";
import Register from "../views/register.vue";
import Login from "../views/login.vue";
import CoursesView from '../views/CoursesView.vue'






const routes = [
  {
    path: "/register",
    name: "Register",
    component: Register,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },

  
  {
    path: '/courses',
    name: 'courses',
    component: CoursesView
  }

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;