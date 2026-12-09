import { createRouter, createWebHistory } from "vue-router";

export default createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      alias: "/search",
      name: "search",
      component: () => import("@/components/EmployeeSearch")
    },
    {
      path: "/employee/:id",
      name: "employee-details",
      component: () => import("@/components/Employee")
    },
    {
      path: "/add",
      name: "add",
      component: () => import("@/components/AddEmployee")
    }
  ]
});
