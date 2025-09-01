<template>
    <div>
        <h3>{{ title }}</h3>
        <p>Цена: {{ price }}</p>
        <div class="controls">
            <button @click="dec">-</button>
            <span>{{ qty }}</span>
            <button @click="inc">+</button>
            <button @click="remove">х</button>
        </div>
        <p>
            Сумма: {{ price * qty }}
        </p>
    </div>
</template>

<script setup>
const props = defineProps({
    id: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    qty: {
        type: Number,
        default: 0
    }
})

const emit = defineEmits(['inc', 'dec', 'remove'])

function inc() { emit('inc', props.id) }
function dec() { emit('dec', props.id) }
function remove() { emit('remove', props.id) }
</script>

<style scoped>
button {
    margin: 0 0.5rem;
}
</style>