<template>
  <div class="card">
  <h3>{{ purity }} Gold Calculator</h3>

    <label>Grams</label>
    <input type="number" v-model.number="grams" min="0" />

    <label>Making Charge (PHP)</label>
    <input type="number" v-model.number="makingCharge" min="0" />

    <button @click="calculate">Calculate</button>

    <div v-if="result">
      <p>Rate / gram: ₱{{ result.ratePerGram.toFixed(2) }}</p>
      <p>Gold Cost: ₱{{ result.goldCost.toFixed(2) }}</p>
      <p>VAT (12%): ₱{{ result.vat.toFixed(2) }}</p>
      <strong>Total: ₱{{ result.total.toFixed(2) }}</strong>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { goldController } from "../controllers/goldController";

// eslint-disable-next-line no-undef
const props = defineProps({
  purity: {
    type: String,
    required: true,
  },
});

const grams = ref(0);
const makingCharge = ref(0);
const result = ref(null);

function calculate() {
  result.value = goldController.calculate(
    props.purity,
    grams.value,
    makingCharge.value
  );
}
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 6px;
  background: #e2ffe3;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
button {
  width: 100%;
  margin-top: 10px;
  background: #68dbab;
}
</style>
