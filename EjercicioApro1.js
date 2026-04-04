function terrenoRectangular(prompt) {
  let base = Number(prompt("Ingresa la base del terreno (metros): "));
  let altura = Number(prompt("Ingresa la altura del terreno (metros): "));
  let area = base * altura;
  let perimetro = 2 * (base + altura);
  let resultado = "";
  resultado += "Base: " + base + " m\n";
  resultado += "Altura: " + altura + " m\n";
  resultado += "Área: " + area + " m²\n";
  resultado += "Perímetro: " + perimetro + " m";
  return resultado;
}
console.log(terrenoRectangular(prompt));