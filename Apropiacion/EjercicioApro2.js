function promedioTresNotas(prompt) {
  let nota1 = Number(prompt("Ingresa la nota 1: "));
  let nota2 = Number(prompt("Ingresa la nota 2: "));
  let nota3 = Number(prompt("Ingresa la nota 3: "));
  let promedio = (nota1 + nota2 + nota3) / 3;
  let resultado = "";
  resultado += "Nota 1: " + nota1 + "\n";
  resultado += "Nota 2: " + nota2 + "\n";
  resultado += "Nota 3: " + nota3 + "\n";
  resultado += "Promedio: " + promedio.toFixed(2);
  return resultado;
}
console.log(promedioTresNotas(prompt));