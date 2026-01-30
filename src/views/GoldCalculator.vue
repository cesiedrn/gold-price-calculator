<template>
  <div class="container">
    <h2>Gold Price Calculators</h2>

    <div class="grid">
      <PurityCalculator
        v-for="(value, purity) in purities"
        :key="purity"
        :purity="purity"
      />
    </div>
  </div>
</template>

<script setup>
import PurityCalculator from "../components/PurityCalculator.vue";
import { goldModel } from "../models/goldModel";

const purities = goldModel.purities;
</script>

<style>
.container {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
}

/* 🔥 THIS IS THE IMPORTANT PART */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* 📱 Tablet */
@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 📱 Mobile */
@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
