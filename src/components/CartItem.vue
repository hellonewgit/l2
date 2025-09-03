<template>
    <div>
        <h3>{{ item.title }}</h3>
        <p>Цена {{ item.price }}</p>
    </div>
    <div class="controls">
        <button @click="dec">-</button>
        <p>{{ item.qty }}</p>
        <button @click="inc">+</button>
        <button @click="remove">X</button>
    </div>
    <div class="sum">
        Сумма: {{ item.qty * item.price }}
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const props = defineProps({
    id: {
        type: Number,
        required: true
    }
})

const item = computed(() => {
    return cart.items.find(i => i.id === props.id) ?? { title: '', price: 0, qty: 0 }
})

function inc() {
    cart.inc(props.id)
}

function dec() {
    cart.dec(props.id)
}

function remove() {
    cart.remove(props.id)
}

</script>

<style scoped>
button {
    margin: 0 0.5rem;
}

.controls {
    display: flex;
    gap: 1rem;
    align-items: center;
}
</style>