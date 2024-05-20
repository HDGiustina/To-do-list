<template>
  <header class="text-center mt-10 text-white	">
    <div >
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <!-- <RouterLink to="/about">About</RouterLink> -->
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<script >
import { RouterLink, RouterView } from 'vue-router'

</script>

<style scoped>


@media (min-width: 1024px) {
 
}
</style>
