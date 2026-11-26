<script setup>
import logotipo from '@/images/logotipo.png'
</script>

<template>
    <header>
        <h1><router-link to="/"><img :src="logotipo" alt=""></router-link></h1>
        <nav>
            <ul>
                <li><router-link to="/cardapio">Cardápio</router-link></li>
                <li><router-link to="/eventos">Eventos</router-link></li>
                <li><router-link to="/contato">Contato</router-link></li>
                <li><router-link to="/carrinho">Carrinho</router-link></li>
            </ul>
        </nav>
    </header>
</template>

<style scoped>
*{
    margin: 0;
    padding: 0;
}
header{
    background-color: #F6F4E9;
    display: flex;
    justify-content: space-between;
    padding: 2rem;
}
ul{
    font-size: large;
    display: flex;
    text-decoration: none;
}
li{
    list-style-type: none;
    margin: 0.5rem 1rem;
    padding: 1rem;
}
li:hover{
    background-color: #F4F4EB;
    border-radius: 2rem;
    padding: 1rem;
}
li:hover a{
    color: #482820;
}
a{
    text-decoration: none;
    color: #FAF4EB;
}
</style>
