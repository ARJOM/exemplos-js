function soma(num1, num2){
    let resultado = num1+num2
    console.log(`A soma entre ${num1} e ${num2} é ${resultado}`)
    return resultado
}

const somar = (n1, n2) => n1-n2

let result = soma(2, 8)
console.log(result)
result = somar(2, 8)
console.log(result)