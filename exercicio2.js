/*
Escreva uma função que receba uma lista de 
10 números e retorne o maior e o menor valor 
encontrado na lista.
*/
function maiorMenor(lista){
    let maior = null
    let menor = null

    for (item of lista){
        if (maior == null || item > maior){
            maior = item
        }
        if (menor == null || item < menor){
            menor = item
        }
    }

    console.log(`O maior número é: ${maior}`)
    console.log(`O menor número é: ${menor}`)
}


let lista = [-1, -2, -3, -4, -5, -10, -9, -8, -7, -6]
maiorMenor(lista)