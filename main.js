import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
     output: process.stdout
})

rl.question("Ingrese un numero decimal: ej-> 7.85 \n", (decimal)=>{
    const floor = Math.floor(decimal)
    console.log(`Èl numero usado en floor es:`, floor)
    console.log(`El numero en ceil`, Math.ceil(decimal))
    console.log(`El numero usando round es:`, Math.round(decimal))
    console.log(`El numero usando trunc es:`, Math.trunc(decimal))
})
