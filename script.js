function calcular() {
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);

  const result = document.getElementById("result");

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    alert("Por favor, preencha as três notas.");
    result.style.display = "none";
    return;
  }

  const media = (n1 + n2 + n3) / 3;

  document.getElementById("r-media").textContent = media.toFixed(2);

  const status = document.getElementById("r-status");

  if (media >= 7) {
    status.textContent = "✅ Aprovado";
    status.className = "result-status aprovado";
  } else {
    status.textContent = "❌ Reprovado";
    status.className = "result-status reprovado";
  }

  result.style.display = "block";
}