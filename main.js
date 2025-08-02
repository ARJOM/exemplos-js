let lista = []
lista.push(2)
lista.push(1)
for (item of lista){
    console.log(item)
}

for (let k=0; k<lista.length; k+=1){
    console.log(lista[k])
}

lista.forEach((item) => console.log(item))
lista.forEach(function (item){
    console.log(item)
})

console.log(lista.map(item => item*2))

let num = 4
while (num > 0){
    console.log("teste")
    num -= 1
}

do {
    console.log("teste do")
} while(num > 0)