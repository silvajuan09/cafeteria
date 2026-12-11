<script setup>
import cafe_principal from '@/images/cafe_principal.png'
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
        price: 'R$ 12,00'
    },
    {
        id: 2,
        name: 'Cappuccino',
        image: cappuccino,
        price: 'R$ 10,00'
    },
    {
        id: 3,
        name: 'Bolo de chocolate',
        image: bólos_chocolate,
        price: 'R$ 15,00'
    },
    {
        id: 4,
        name: 'Croissant',
        image: croissant,
        price: 'R$ 15,00'
    }
])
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
            <CardPadrao v-for="item in produtos" :key="item.id"
            :imagem="item.image"
            :titulo="item.name"
            :preco="item.price"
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
