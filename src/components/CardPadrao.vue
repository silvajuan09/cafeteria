<script setup>
defineProps({
    imagem: {
        type: String
    },
    titulo: {
        type: String,
        required: true
    },
    preco: {
        type: String
    }
})
</script>

<template>
    <div class="card">
        <img v-if="imagem" :src="imagem" alt="">
        <h3>{{ titulo }}</h3>
        <h3>{{ preco }}</h3>
    </div>
</template>

<style scoped>
div.card {
    width: 300px;
    border-radius: 2rem;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 1rem;
    padding-bottom: 1rem;
}
div img {
    width: 100%;
    height: 180px;
}
div.card div{
    padding: 12px 16px;
    color: #333333;
}
div.card h3 {
    margin: 4px 4px 4px 0.8rem;
    font-size: 1.1rem;
}
div.card p {
    margin: 8px;
    font-size: 0.9rem;
    color: #444444;
}
</style>