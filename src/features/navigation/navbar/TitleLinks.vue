<script setup lang="ts">
import type { Place } from "@/core/domain/locations/locations.types";
import { itemPath } from "@/core/routing";

const { showhouses } = defineProps<{
  showhouses: Place[];
}>();
</script>

<template>
  <div class="title-links">
    <p class="title">Musterhäuser</p>
    <ul class="links">
      <li v-for="showhouse in showhouses" :key="showhouse.slug">
        <a :href="itemPath('showhouse', showhouse.slug)">{{ showhouse.title }}</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.title-links {
  font-size: var(--fs-body);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);

  .links {
    font-size: var(--fs-body-sm);
    color: var(--clr-content-tertiary);
  }
}
</style>
