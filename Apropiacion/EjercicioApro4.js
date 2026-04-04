function operacionMisteriosa() {
  let resultado = "";
  let paso1 = 20 + 10;
  resultado += "Paso 1 - (20 + 10) = " + paso1 + "\n";
  let paso2 = paso1 / 5;
  resultado += "Paso 2 - " + paso1 + " / 5 = " + paso2 + "\n";
  let paso3 = 3 * 2;
  resultado += "Paso 3 - 3 * 2 = " + paso3 + "\n";
  let paso4 = paso2 + paso3;
  resultado += "Paso 4 - " + paso2 + " + " + paso3 + " = " + paso4 + "\n";
  let paso5 = paso4 - 4;
  resultado += "Paso 5 - " + paso4 + " - 4 = " + paso5 + "\n";
  resultado += "Resultado final: " + paso5;
  return resultado;
}
console.log(operacionMisteriosa());