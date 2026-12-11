<script setup>
import cafe_principal from '@/images/cafe_principal.png'

import CardPadrao from '@/components/CardPadrao.vue';

import { useCardapioStore } from '@/stores/useCardapioStore'
import { useCarrinhoStore } from '@/stores/useCarrinhoStore'
import { storeToRefs } from 'pinia'


const cardapio = useCardapioStore()
const carrinho = useCarrinhoStore()

const { produtos } = storeToRefs(cardapio)

function formatarPreco(preco) {
    return preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
}

function adicionarAoCarrinho(produto) {
    carrinho.adicionarProduto(produto)
}
</script>

<template>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://gstatic.com" crossorigin>
        <link href="https://googleapis.com" rel="stylesheet">
    <main>
        <section>
            <div id="txt_princ">
                <h1>Mais que café, boas <b>experiências</b></h1>
                <p>Sabor, aconchego e momentos especiais em um só lugar!</p>
                <button><router-link to="/cardapio">Ver nosso cardápio</router-link></button>
            </div>
            <div>
                <img :src="cafe_principal" alt="">
            </div>
        </section>
    
        <h2>Destaques</h2>
        <section class="destaques">
            <CardPadrao
                v-for="item in produtos"
                :key="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :preco="formatarPreco(item.price)"
                @adicionar="adicionarAoCarrinho(item)"
            />
        </section>
    </main>
</template>

<style scoped>
main{
    width: 120%;
    margin: 0 auto;
}
h1{
    font-weight: normal;
    font-size:300%;
}
h2{
    font-size: 2.2rem;
}
p{
    font-size: 150%;
}
button{
    font-size: 100%;
    margin-top: 1rem;
    background-color: #472820;
    border: none;
    border-radius: 2rem;
    padding: 1rem;
}
#txt_princ{
    margin-left: 2rem;
}
a{
    text-decoration: none;
    color: #F6F4E9;
}
section{
    background-color: #F3EADB;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
}
section div{
    width: 50%;
}
section img{
    width: 100%;
    height: auto;
}
.destaques{
    background-color: #E9E5DB;
}
</style>
