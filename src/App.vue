<script setup>
import { reactive, computed } from 'vue';
import CartItem from './components/CartItem.vue';

const cart = reactive([
  {
    id: 1,
    title: 'Book',
    price: 1200,
    qty: 1,
  },
  {
    id: 2,
    title: 'Pen',
    price: 140,
    qty: 2,
  }
])

const isEmpty = computed(() => cart.length === 0)
const total = computed(() => {
  return cart.reduce((acc, item) => {
    return acc + item.price * item.qty
  }, 0)
})

function onInc(id) {
  const item = cart.find(i => i.id === id)
  if (item) item.qty++
}

function onDec(id) {
  const item = cart.find(i => i.id === id)
  if (item && item.qty > 1) item.qty--
}

function onRemove(id) {
  const idx = cart.findIndex(i => i.id === id)
  if (idx !== -1) cart.splice(idx, 1)
}
</script>

<template>
  <h1>Корзина</h1>
  <p v-if="isEmpty">Товары не добавлены в корзину</p>
  <ul v-else>
    <li v-for="item in cart" :key="item.id">
      <CartItem :id="item.id" :title="item.title" :price="item.price" :qty="item.qty" @inc="onInc" @dec="onDec"
        @remove="onRemove" />
    </li>
  </ul>
  <p v-if="!isEmpty">Итого {{ total }}</p>
</template>
<style scoped>
ul {
  list-style-type: none;
}
</style>
