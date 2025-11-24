// queryselector

// documente: representa a página como um todo
// .queryselector(h1) bbusca o primeiro elemento h1 da pagina
//textconten: ele acessa ou altera o texto interno daquele elemento


document.querySelector("h1").textContent = "Carro do Toretto"
document.querySelector("h1") .style.fontSize = "4rem"



document.querySelector("h1").style.color = "red"

// GetElementById 

document.getElementById ("mensagem").style.color = "green"
document.getElementById ("mensagem").style.fontSize = "3rem"


let alertas = document.getElementsByClassName("alerta")
console.log(alertas)

alertas[0].style.color = "green"
alertas[1].style.color = "orange"
alertas[1].style.fontweight = "bold"