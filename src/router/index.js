import { createRouter, createWebHistory } from "vue-router";
import Register from "../views/register.vue";
import Login from "../views/login.vue";
import CoursesView from '../views/CoursesView.vue'
import StudentView from "../views/StudentView.vue";
import IndexNavbar from "../components/IndexNavbar.vue";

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
  },
  {
    path: '/student',
    name: 'student',
    component: StudentView
  },
  
{
  path:'/navbar',
  name:'AppNavbar',
  component:"AppNavbar"
}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;