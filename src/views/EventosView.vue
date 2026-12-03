<template>
    <main>
        <h2>Eventos</h2>
        <p>Confira nossas promoções, aproveite ofertas especiais e descubra as vantagens que preparamos para você!</p>

        <section>
            <div class="titulo">
                <h3>Festival de Cafés!</h3>
                <p>Um convite para descobrir novos sabores!</p>
            </div>

            <div class="descricao">
                <p>Experimente diferentes tipos de café, preparados especialmente para a ocasião. Uma oportunidade de conhecer novas combinações e aproveitar momentos especiais.</p>
            </div>
        </section>

        <section>
            <div class="titulo">
                <h3>Happy Hour</h3>
                <p>Seu fim de tarde merece um café especial!</p>
            </div>

            <div class="descricao">
                <p>Aproveite descontos em cafés selecionados e acompanhamentos durante nosso horário especial. Uma pausa perfeita para relaxar e aproveitar.</p>
            </div>
        </section>

        <section>
            <div class="titulo">
                <h3>Combo Especial</h3>
                <p>Café e acompanhamento: a combinação perfeita!</p>
            </div>

            <div class="descricao">
                <p>Escolha entre nossas opções de cafés e combine com um doce ou salgado por um preço promocional. Disponível por tempo limitado.</p>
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