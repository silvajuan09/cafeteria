
<script setup>
defineProps({
    produto: {
        type: Object,
        required: true
    }
})

const emit = defineEmits([
    'aumentar',
    'diminuir',
    'remover'
])
</script>

<template>
    <div class="item-carrinho">

        <img :src="produto.image" :alt="produto.name">

        <div class="info-produto">
            <h3>{{ produto.name }}</h3>
            <p>{{ produto.price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}) }}</p>
        </div>

        <div class="quantidade">
            <button @click="emit('diminuir')">-</button>
            <span>{{ produto.quantidade }}</span>
            <button @click="emit('aumentar')">+</button>
        </div>

        <p class="subtotal">
            {{(produto.price * produto.quantidade).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}}
        </p>

        <button @click="emit('remover')">Remover</button>
    </div>
</template>

<style scoped>
.item-carrinho {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem;
    background-color: white;
    border-radius: 1rem;
    margin-bottom: 1rem;
}
.item-carrinho img {
    width: 100px;
    height: 90px;
    object-fit: cover;
    border-radius: 0.7rem;
}
.info-produto {
    flex: 1;
}

.quantidade {
    display: flex;
    align-items: center;
    gap: 0.7rem;
}

.quantidade button {
    cursor: pointer;
}

.subtotal {
    font-weight: bold;
}
button {
    margin: 1rem;
    padding: 0.5rem 0.8rem;
    border: none;
    border-radius: 0.7rem;
    background-color: #482820;
    color: white;
    font-size: 1rem;
    cursor: pointer;

}
button:hover {
    background-color: #684033;
}
</style>
