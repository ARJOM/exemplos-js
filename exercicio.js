/*
Escreva um programa que realize uma iteração entre 0 e 99. 
No final, exiba o valor da soma de todos os números pares 
e a soma de todos os números ímpares.
for (let k=0; k<limite; k+=1){
    console.log(k)
}
*/
let somaPar = 0
let somaImpar = 0

for (let k=0; k<=99; k+=1){
    if (k%2==0){
        somaPar+=k
    } else {
        somaImpar+=k
    }
}

console.log(`A soma dos números pares é ${somaPar}`)
console.log(`A soma dos números ímpares é ${somaImpar}`)