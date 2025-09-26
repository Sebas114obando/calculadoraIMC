document.getElementById("imcForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let peso = parseFloat(document.getElementById("peso").value);
  let alturaCm = parseFloat(document.getElementById("altura").value);
  let resultadoDiv = document.getElementById("resultado");

  if (peso > 0 && alturaCm > 0) {
    let alturaM = alturaCm / 100;
    let imc = peso / (alturaM * alturaM);

    let mensaje = "";
    let color = "";

    switch (true) {
      case imc < 18.5:
        mensaje = "Bajo peso";
        color = "#f39c12"; // amarillo
        break;
      case imc < 25:
        mensaje = "Peso normal";
        color = "#2ecc71"; // verde
        break;
      case imc < 30:
        mensaje = "Sobrepeso";
        color = "#19d250ff"; // naranja
        break;
      default:
        mensaje = "Obesidad";
        color = "#e74c3c"; // rojo
    }

    resultadoDiv.style.display = "block";
    resultadoDiv.style.background = color;
    resultadoDiv.style.color = "white";
    resultadoDiv.innerText = `Tu IMC es ${imc.toFixed(2)} (${mensaje})`;

  } else {
    resultadoDiv.style.display = "block";
    resultadoDiv.style.background = "#e74c3c";
    resultadoDiv.style.color = "white";
    resultadoDiv.innerText = " Ingresa valores válidos en los campos.";
  }
});
