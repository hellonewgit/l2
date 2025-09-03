import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCartStore = defineStore("cart", () => {
    const items = ref([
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

    const isEmpty = computed(() => items.length === 0)

    const total = computed(() => {
        return items.value.reduce((acc, item) => {
            return acc + item.price * item.qty
        }, 0)
    })

    const find = (id) => items.value.find(item => item.id === id)

    function inc(id) {
        const it = find(id);
        if (it) it.qty++
    }

    function dec(id) {
        const it = find(id);
        if (it && it.qty > 1) it.qty--
    }

    function remove(id) {
        const idx = items.value.findIndex(i => i.id === id)
        if (idx !== -1) items.value.splice(idx, 1)
    }

    return { items, isEmpty, total, inc, dec, remove }
})