import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'

interface Produto {
    id: number
    name: string
    image: string
    price: number
    quantidade: number
}

export const useCarrinhoStore = defineStore('carrinho', () => {
    //Define e exporta a store usando o formato Setup Store
    //'carrinho' é o identificador único da store dentro do pinia

    const STORAGE_KEY = 'carrinho_cafeteria'
    //Cria a chave no localStorage

    const carregarCarrinho = () => {
        const carrinhoSalvo = localStorage.getItem(STORAGE_KEY)
        //Recupera os dados salvos no navegador

        if ( carrinhoSalvo ){
            try {
                return JSON.parse(carrinhoSalvo)
            } catch (e) {
                console.error('Erro ao ler o carrinho')
            }
        }
        return [] //Caso não exista nada salvo, retorna um carrinho vazio
    }

    const itens = ref<Produto[]>(carregarCarrinho())
    //Declara a variável de estado reativa e carrega os produtos salvos

    //Adiciona um produto ao carrinho
    const adicionarProduto = (produto: Omit<Produto, 'quantidade'>) => {
        const produtoExistente = itens.value.find(
            item => item.id === produto.id
        )

        if (produtoExistente) {
            produtoExistente.quantidade++
            //Se o produto já estiver no carrinho, aumenta sua quantidade
        } else {
            itens.value.push({
                ...produto,
                quantidade: 1
            })
            //Caso contrário, adiciona o produto com quantidade inicial 1
        }
    }

    //Remove um produto do carrinho
    const removerProduto = (id: number) => {
        itens.value = itens.value.filter(
            item => item.id !== id
        )
    }

    //Altera a quantidade de um produto
    const alterarQuantidade = (id: number, quantidade: number) => {
        const produto = itens.value.find(
            item => item.id === id
        )

        if (produto) {
            if (quantidade <= 0) {
                removerProduto(id)
            } else {
                produto.quantidade = quantidade
            }
        }
    }

    //Esvazia o carrinho
    const limparCarrinho = () => {
        itens.value = []
    }

    //Calcula a quantidade total de unidades no carrinho
    const totalItens = computed(() => {
        return itens.value.reduce(
            (total, item) => total + item.quantidade, 0
        )
    })

    //Calcula o valor total da compra
    const valorTotal = computed(() => {
        return itens.value.reduce(
            (total, item) => total + item.price * item.quantidade, 0
        )
    })

    //Observa as mudanças nos itens do carrinho
    watch(
        () => itens.value,
        (novosItens) => {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(novosItens)
            )
            //Salva automaticamente os dados atualizados no localStorage
        },
        { deep: true }
    )

    return {
        itens,
        totalItens,
        valorTotal,
        adicionarProduto,
        removerProduto,
        alterarQuantidade,
        limparCarrinho
    }
})
