function somar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 + valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

function subtrair(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 - valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

function multiplicar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 * valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

function dividir(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 / valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

function potencia(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 ** valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}

function restoDivisao(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "É necessário informar um valor"
        return;
    }

    const resultado = valor1 % valor2
    
    console.log(resultado)
    
    window.document.getElementById("resultado").innerHTML = `${resultado}`
}