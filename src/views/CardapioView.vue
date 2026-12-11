<script setup>
import { useCarrinhoStore } from '@/stores/useCarrinhoStore'
import { useCardapioStore } from '@/stores/useCardapioStore'
import { storeToRefs } from 'pinia'

import CardPadrao from '@/components/CardPadrao.vue';

const cardapio = useCardapioStore()
const carrinho = useCarrinhoStore()

const {
    categorias,
    categoriaSelecionada,
    termoBusca,
    produtosFiltrados
} = storeToRefs(cardapio)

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
    <main>
        <h2>Cardápio</h2>
        <p>Explore nosso cardápio, conheça nossas delícias e escolha seus favoritos para aproveitar!</p>

        <!-- Campo de pesquisa -->
        <input
            v-model="termoBusca"
            type="text"
            placeholder="Pesquisar produto..."
        >

        <!-- Categorias -->
        <div class="categorias">
            <button
                v-for="categoria in categorias"
                :key="categoria"
                @click="cardapio.selecionarCategoria(categoria)"
                :class="{ selecionada: categoriaSelecionada === categoria }"
            >
                {{ categoria }}
            </button>
        </div>

        <!-- Produtos -->
        <section>
            <CardPadrao
                v-for="item in produtosFiltrados"
                :key="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :preco="formatarPreco(item.price)"
                @adicionar="adicionarAoCarrinho(item)"
            />
        </section>

        <!-- Mensagem quando não houver resultados -->
        <p v-if="produtosFiltrados.length === 0" class="aviso">
            Nenhum produto encontrado!
        </p>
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
    margin-top: 2rem;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
}
input{
    border: none;
    border-radius: 1.5rem;
    padding: 1rem;
}
.categorias {
    display: grid;
    grid-template-columns: repeat(4, max-content);
    gap: 0.5rem;
    margin-top: 1rem;
}
.categorias button{
    background-color: #472820;
    color: white;
    border: none;
    border-radius: 1.5rem;
    padding: 1rem;
    cursor: pointer;
}
.aviso{
    margin: 5rem 0;
    background-color: #472820;
    color: white;
    width: 35%;
    border-radius: 1rem;
    padding: 1rem;
}
</style>