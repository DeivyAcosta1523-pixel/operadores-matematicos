function produccionFabrica() {
  const piezasPorHora = 250;
  const horasTrabajadas = 8;
  const capacidadCaja = 12;

  let totalPiezas = piezasPorHora * horasTrabajadas;
  let cajasLlenas = Math.floor(totalPiezas / capacidadCaja);
  let piezasSobrantes = totalPiezas % capacidadCaja;

  let resultado = "";
  resultado += "=== PRODUCCIÓN DE FÁBRICA ===\n";
  resultado += "Piezas por hora: " + piezasPorHora + "\n";
  resultado += "Horas trabajadas: " + horasTrabajadas + "\n";
  resultado += "Total de piezas: " + totalPiezas + "\n";
  resultado += "Cajas llenas: " + cajasLlenas + "\n";
  resultado += "Piezas sobrantes: " + piezasSobrantes;
  return resultado;
}
console.log(produccionFabrica());
