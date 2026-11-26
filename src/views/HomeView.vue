<script setup>
import cafe_principal from '@/images/cafe_principal.png'
</script>

<template>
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

</template>

<style scoped>
h1{
    font-weight: normal;
    font-size:450%;
}
p{
    font-size: 225%;
}
button{
    font-size: 200%;
    margin-top: 1rem;
    background-color: #472820;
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
</style>
