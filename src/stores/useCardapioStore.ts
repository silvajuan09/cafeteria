
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import cafe_gelado from '@/images/cafe_gelado.png'
import bólos_chocolate from '@/images/bólos_chocolate.png'
import cappuccino from '@/images/cappuccino.png'
import croissant from '@/images/images.png'

// Define a estrutura de um produto
interface Produto {
    id: number
    name: string
    image: string
    price: number
    categoria: string
}

export const useCardapioStore = defineStore('cardapio', () => {

    const produtos = ref<Produto[]>([
        {
            id: 1,
            name: 'Café Gelado',
            image: cafe_gelado,
            price: 12,
            categoria: 'Cafés'
        },
        {
            id: 2,
            name: 'Cappuccino',
            image: cappuccino,
            price: 10,
            categoria: 'Cafés'
        },
        {
            id: 3,
            name: 'Bolo de chocolate',
            image: bólos_chocolate,
            price: 15,
            categoria: 'Bolos'
        },
        {
            id: 4,
            name: 'Croissant',
            image: croissant,
            price: 15,
            categoria: 'Salgados'
        }
    ])

    // Armazena as categorias disponíveis
    const categorias = ref([
        'Todos',
        'Cafés',
        'Bolos',
        'Salgados'
    ])

    // Controla a categoria selecionada pelo usuário
    const categoriaSelecionada = ref('Todos')

    // Armazena o texto digitado na pesquisa
    const termoBusca = ref('')

    // Filtra os produtos conforme a categoria e a pesquisa
    const produtosFiltrados = computed(() => {
        return produtos.value.filter(produto => {

            const correspondeCategoria =
                categoriaSelecionada.value === 'Todos' ||
                produto.categoria === categoriaSelecionada.value

            const correspondeBusca =
                produto.name.toLowerCase().includes(
                    termoBusca.value.toLowerCase()
                )

            return correspondeCategoria && correspondeBusca
        })
    })

    // Altera a categoria selecionada
    const selecionarCategoria = (categoria: string) => {
        categoriaSelecionada.value = categoria
    }

    // Limpa os filtros da pesquisa
    const limparFiltros = () => {
        categoriaSelecionada.value = 'Todos'
        termoBusca.value = ''
    }

    return {
        produtos,
        categorias,
        categoriaSelecionada,
        termoBusca,
        produtosFiltrados,
        selecionarCategoria,
        limparFiltros
    }
})
