<script setup>
import { useEventosStore } from '@/stores/useEventosStore'

const eventosStore = useEventosStore()
</script>

<template>
    <main>
        <h2>Eventos</h2>
        <p>Confira nossas promoções, aproveite ofertas especiais e descubra as vantagens que preparamos para você!</p>

        <section v-for="evento in eventosStore.eventos" :key="evento.id">
            <div class="titulo">
                <h3>{{ evento.titulo }}</h3>
                <p>{{ evento.subtitulo }}</p>
            </div>

            <div class="descricao">
                <p>{{ evento.descricao }}</p>
            </div>
        </section>
    
    </main>
</template>

<style scoped>
main{
    width: 100%;
    margin: 0 auto;
    height: fit-content;
}
h2{
    font-size: 3.5rem;
    padding-top: 1rem;
} 
p{
    width: 50%;
    font-size: 1.8rem;
}
h3{
    font-size: 2rem;
}
section{
    display: flex;
    margin: 2rem 0;
}
div{
    padding: 2rem;
}
section p{
    width: 100%;
}
.titulo{
    background-color: #F6F4E9;
    border-radius: 3rem 0 0 3rem;
    
    width: 20rem;
    flex-shrink: 0;

}
.descricao{
    background-color: #472820;
    border-radius: 0 3rem 3rem 0;
    color: white;
}
</style>