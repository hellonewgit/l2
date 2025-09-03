<template>
    <div class="controls">
        <button @click="decrement">-</button>
        <span>{{ count }}</span>
        <button @click="increment">+</button>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useCounterStore } from '../stores/counter';

const store = useCounterStore();
const { count } = storeToRefs(store);
const { increment, decrement } = store;
</script>

<style scoped>
button {
    margin: 0 0.5rem;
}

.controls {
    display: flex;
    align-items: center;
}
</style>