function conversorTiempo() {
  const segundos = 7200;

  let minutos = segundos / 60;
  let horas = minutos / 60;
  let dias = horas / 24;

  let resultado = "";
  resultado += "=== CONVERSOR DE TIEMPO ===\n";
  resultado += "Segundos: " + segundos + "\n";
  resultado += "Minutos: " + minutos + "\n";
  resultado += "Horas: " + horas + "\n";
  resultado += "Días: " + dias.toFixed(4);
  return resultado;
}
console.log(conversorTiempo());
