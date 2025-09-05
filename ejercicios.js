// Ejercicio 1: Conversión y suma de precios 
// El programa debe pedir al usuario que ingrese tres precios en formato de texto (ejemplo: 
// "12.5", "20.99", "30"). 
// • Convierte cada valor a número usando parseFloat. 
// • Calcula la suma total. 
// • Muestra el resultado con exactamente dos decimales utilizando toFixed(2).

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
     output: process.stdout
})
// rl.question("Ingrese el primer precio ",(p1)=>{
//     rl.question("Ingrese el segundo precio ",(p2)=>{
//     rl.question("Ingrese el Tercer precio ",(p3)=>{
//         let precio1 = parseFloat(p1)
//         let precio2 = parseFloat(p2)
//         let precio3 = parseFloat(p3)
//         let sumaTotal = precio1 + precio2 + precio3
//         console.log(`La suma total de los 3 precios es igual a ${sumaTotal.toFixed(2)}`)
//         rl.close()
//     })
//     })
// })

// Ejercicio 2: Estadísticas de una lista de números 
// Solicita al usuario que ingrese una serie de números enteros separados por espacios. 
// • Convierte los valores a números usando Number. 
// • Obtén el número mayor y el menor utilizando Math.max y Math.min. 
// • Calcula el promedio y muéstralo con toPrecision(3). 

// rl.question("Ingrese una serie de numeros enteros separados por espacios ",(nums)=>{
//     let numInt = nums.split(" ").map(num => Number(num))
//     let numMayor = Math.max(...numInt)
//     let numMenor = Math.min(...numInt)
   
//      let sum = numInt.reduce((acc, n) => acc + n, 0);
     
//      let promedio = sum / numInt.length
//      console.log(`El promedio es ${promedio.toPrecision(3)}`)
//      console.log(`El numero mayor es ${numMayor}`)
//      console.log(`El numero menor es ${numMenor}`)
//      rl.close()

// })

// Ejercicio 3: Juego de potencias aleatorias 
// Genera dos números aleatorios: 
// • La base debe ser un número entre 2 y 10. 
// Manejo de Estructura de Datos 
// Programacion Estructurada
//  • El exponente debe ser un número entre 1 y 5. 
// El programa debe pedir al usuario el resultado de la potencia. 
// • Convierte la respuesta con parseInt. 
// • Comprueba si es correcta comparando con Math.pow(base, exponente). 
// • Si el usuario falla, muestra la respuesta correcta y la diferencia absoluta con 
// Math.abs. 
   let base = Math.floor(Math.random()*9) + 2
   let expo = Math.floor(Math.random()*5) + 1

   rl.question(`¿Cuanto es ${base} elevado al ${expo}? `, (respuesta) => {
    let respu = parseInt(respuesta)
    let respuCorrecta = Math.pow(base, expo)

    if (respu === respuCorrecta){
        console.log(`Es correcto`)
    } else {
        let diferencia = Math.abs(respuCorrecta - respu)
        console.log(`Error, la respuesta correcta es ${respuCorrecta}`)
        console.log(`La diferencia absoluta con tu respuesta es ${diferencia}`)
    }
    rl.close()
   })