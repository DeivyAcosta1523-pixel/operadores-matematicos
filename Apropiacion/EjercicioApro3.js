function contadorVisitas() {
  let contador = 100;
  let resultado = "";
  resultado += "Contador inicial: " + contador + "\n";
  contador = contador + 25;
  resultado += "Después de 25 visitas: " + contador + "\n";
  contador = contador - 10;
  resultado += "Después de perder 10: " + contador + "\n";
  contador = contador * 2;
  resultado += "Después de duplicar: " + contador;
  return resultado;
}
console.log(contadorVisitas());