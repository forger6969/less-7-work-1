let arr = [3, 4, 5, 6, 7, 8, 9, 10]
let arrJuft = []
let arrToq = []

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        arrJuft.push(`juft: ` + arr[i])
    }

    else {
        arrToq.push(`toq: ` + arr[i])
    }
}

console.log(arr)
console.log(arrJuft)
console.log(arrToq)