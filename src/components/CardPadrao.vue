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

const emit = defineEmits(['adicionar'])
// defineEmits: o componente pode emitir um evento chamado 'adicionar'
// emit('adicionar'): dispara o evento quando o botão é clicado
// permite que a página 'escute' o evento e chame a função da Store
</script>

<template>
    <div class="card">
        <img v-if="imagem" :src="imagem" alt="">
        <div class="info">
            <div class="texto">
                <h3>{{ titulo }}</h3>
                <h3>{{ preco }}</h3>
            </div>

            <button @click="emit('adicionar')">+</button>
        </div>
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
div.info{
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-height: 3rem;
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
div.card button {
    margin: 1rem;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 1rem;
    background-color: #482820;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;

}

div.card button:hover {
    background-color: #684033;
}
</style>