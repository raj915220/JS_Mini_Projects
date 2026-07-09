let result = document.getElementById("result")

function Add(){
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)

    result.innerText = "Result: " + (num1+num2)
}

function Subtract(){
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)

    result.innerText = "Result: " + (num1-num2)
}

function Multiply(){
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)

    result.innerText = "Result: " + (num1*num2)
}

function Divied(){
    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)

    result.innerText = "Result: " + (num1/num2)
}

function clearData(){
    document.getElementById("num1").value = ""
    document.getElementById("num2").value=""
    document.getElementById("result").innerText = "Result: "
}

