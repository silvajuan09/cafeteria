<script setup>
import { useCarrinhoStore } from '@/stores/useCarrinhoStore'
import cafe_gelado from '@/images/cafe_gelado.png'
import bólos_chocolate from '@/images/bólos_chocolate.png'
import cappuccino from '@/images/cappuccino.png'
import croissant from '@/images/images.png'

import CardPadrao from '@/components/CardPadrao.vue';
import { ref } from 'vue';


const produtos = ref([
    {
        id: 1,
        name: 'Café Gelado',
        image: cafe_gelado,
        price: 12
    },
    {
        id: 2,
        name: 'Cappuccino',
        image: cappuccino,
        price: 10
    },
    {
        id: 3,
        name: 'Bolo de chocolate',
        image: bólos_chocolate,
        price: 15
    },
    {
        id: 4,
        name: 'Croissant',
        image: croissant,
        price: 15
    }
])

const carrinho = useCarrinhoStore()

function adicionarAoCarrinho(produto) {
    carrinho.adicionarProduto(produto)
}
</script>

<template>
    <main>
        <h2>Cardápio</h2>
        <p>Explore nosso cardápio, conheça nossas delícias e escolha seus favoritos para aproveitar!</p>

        <h3>Cafés</h3>
        <section>
            <CardPadrao v-for="item in produtos" :key="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :preco="item.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                })"
                @adicionar="adicionarAoCarrinho(item)"
            />
        </section>

        <h3>Chá</h3>
        <section>
            <CardPadrao v-for="item in produtos" :key="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :preco="item.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                })"
                @adicionar="adicionarAoCarrinho(item)"
            />
        </section>

        <h3>Bolos</h3>
        <section>
            <CardPadrao v-for="item in produtos" :key="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :preco="item.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                })"
                @adicionar="adicionarAoCarrinho(item)"
            />
        </section>
    </main>
    
</template>

<style scoped>
main{
    width: 110%;
    margin: 0 auto;
}

h2{
    font-size: 3.5rem;
    padding-top: 1rem;
}
p{
    font-size: 1.6rem;
    padding-bottom: 3rem;
}
h3{
    font-size: 2rem;
}
section{
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
}
</style>