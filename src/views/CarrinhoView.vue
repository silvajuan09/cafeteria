<script setup>
import CardCarrinho from '@/components/CardCarrinho.vue'
import { useCarrinhoStore } from '@/stores/useCarrinhoStore'

const carrinho = useCarrinhoStore()

function formatarPreco(preco) {
    return preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
}
</script>

<template>
    <section id="principal">
        <h2>Carrinho</h2>
        <p>Visualize suas informações, seus itens e finalize usa compra!</p>
    </section>

    <section v-if="carrinho.itens.length > 0">

        <CardCarrinho
            v-for="item in carrinho.itens"
            :key="item.id"
            :produto="item"
            @aumentar="carrinho.alterarQuantidade(item.id, item.quantidade + 1)"
            @diminuir="carrinho.alterarQuantidade(item.id, item.quantidade - 1)"
            @remover="carrinho.removerProduto(item.id)"
        />

    <div class="resumo">
        <h3>Total de itens: {{ carrinho.totalItens }}</h3>
        <h2>Total: {{ formatarPreco(carrinho.valorTotal) }}</h2>

        <button @click="carrinho.limparCarrinho">
            Esvaziar carrinho
        </button>
    </div>

    </section>

    <section v-else class="else">
        <h3>Seu carrinho está vazio!</h3>
        <p>Adicione alguns produtos do nosso cardápio.</p>
    </section>
</template>

<style scoped>
main{
    width:50%;
    margin: 1rem auto;
}
#principal{
    font-size: 2rem;
}
#principal p{
    width: 50%;
}
section{
    margin: 2rem 0 0 0; 
}
button {
    margin: 1rem 0;
    padding: 0.8rem 1.3rem;
    border: none;
    border-radius: 0.7rem;
    background-color: #472820;
    color: white;
    font-size: 1.1rem;
    cursor: pointer;

}
button:hover {
    background-color: #684033;
}
.else{
    background-color: #472820;
    width: 50%;
    color: white;
    border-radius: 1rem;
    padding: 1rem;
    font-size: 1.2rem;
}
</style>