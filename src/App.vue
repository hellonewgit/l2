<script setup>
import CartItem from './components/CartItem.vue';
import { useCartStore } from './stores/cart';

const cart = useCartStore();
</script>

<template>
  <h1>Корзина</h1>
  <p v-if="cart.isEmpty">Товары не добавлены в корзину</p>
  <ul v-else>
    <li v-for="item in cart.items" :key="item.id">
      <CartItem :id="item.id" />
    </li>
  </ul>
  <p v-if="!cart.isEmpty">Итого {{ cart.total }}</p>

</template>
<style scoped>
ul {
  list-style-type: none;
}
</style>
