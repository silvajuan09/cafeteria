<script setup>
import logotipo_invertido from '@/images/logotipo-invertido.png'
</script>

<template>
    <footer>
        <section>
            <div>
                <img :src="logotipo_invertido" alt="">
                <h3>Cafeteria</h3>
                <p>Um bom café transforma o dia</p>
            </div>
            <div>
                <h3>Navegação</h3>
                <nav>
                    <ul>
                        <li><router-link to="/cardapio">Cardápio</router-link></li>
                        <li><router-link to="/eventos">Eventos</router-link></li>
                        <li><router-link to="/contato">Contato</router-link></li>
                        <li><router-link to="/carrinho">Carrinho</router-link></li>
                    </ul>
                </nav>
            </div>
            <div>
                <h3>Redes Sociais</h3>
                <nav>
                    <ul>
                        <li><a href="#">Instagram</a></li>
                        <li><a href="#">Facebook</a></li>
                        <li><a href="#">WhatsApp</a></li>
                    </ul>
                </nav>
            </div>
        </section>
        <p>© 2026 Cafeteria. Todos os direitos reservados.</p>
    </footer>
</template>

<style scoped>
*{
    margin: 0;
    padding: 0;
}
footer{
    padding: 1.3rem;
}
section{
    display: grid;
    grid-template-columns: 1fr auto auto;
    column-gap: 10rem;
    align-items: start;
    margin-bottom: 1rem;
}
section div:first-child p{
    text-align: left;
}
div{
    font-size: larger;
    margin: 1rem;
}
ul{
    
    text-decoration: none;
}
li{
    list-style-type: none;
}
a{
    text-decoration: none;
    color: #FAF4EB;
}
p{
    text-align: center;
}
</style>