function gastosViaje() {
  const transporte = 120000;
  const alojamiento = 200000;
  const alimentacion = 150000;
  const personas = 4;
  const aportePorPersona = 130000;
  let total = transporte + alojamiento + alimentacion;
  let costoPorPersona = total / personas;
  let totalRecaudado = aportePorPersona * personas;
  let sobrante = totalRecaudado - total;
  let resultado = "";
  resultado += "=== GASTOS DE VIAJE ===\n";
  resultado += "Transporte: $" + transporte + "\n";
  resultado += "Alojamiento: $" + alojamiento + "\n";
  resultado += "Alimentación: $" + alimentacion + "\n";
  resultado += "Total: $" + total + "\n";
  resultado += "Costo por persona: $" + costoPorPersona + "\n";
  resultado += "Aporte por persona: $" + aportePorPersona + "\n";
  resultado += "Total recaudado: $" + totalRecaudado + "\n";
  resultado += "Sobrante: $" + sobrante;
  return resultado;
}
console.log(gastosViaje());