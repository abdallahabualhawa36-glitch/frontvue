

<script setup>
import { onMounted } from "vue";
import api from "./services/api";
onMounted(async () => {
    try {
        const res = await api.get("/user");
        console.log(res.data);
    } catch (error) {
        console.log(error);
    }
});
</script>

<template>
  <router-view />
</template>