import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
     output: process.stdout
})

rl.question("Escribe una operacion ejemplo: '10 + 20'", (operacion)=>{
    //split(" ")
    let partes = operacion.split(" ")
    console.log(partes[0])
    //variable
    //operacion
    let tipoOperacion = partes[1]
    //valor y convertir a numero
    let valor1 = Number(partes[0])
    let valor2 = Number(partes[2])

    //  Si valor 1 y valor 2 son numeros
    console.log(typeof(valor1))
    if(isNaN(valor1) || isNaN(valor2)){
        console.log("Error los valores ingresados no son numeros")
        rl.close()
        return
    }

let resultado
    switch (tipoOperacion) {
        case "+":
        resultado = valor1 + valor2
         break
        case "-":
            resultado = valor1 - valor2
            break
        case "*":
            resultado = valor1 * valor2
            break
        case "/":
            resultado = valor2 !== 0 ? valor1/valor2 : "No se puede dividir entre 0"
            break 

        default:
            console.log("Tipo de operacion ingresada no valida")
            rl.close()
            return
        

    }
    console.log("Resultado", resultado)
    rl.close()
    
})


