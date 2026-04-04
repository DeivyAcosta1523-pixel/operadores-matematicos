function estadisticasCalificaciones() {
  const nota1 = 4.5;
  const nota2 = 3.8;
  const nota3 = 2.9;
  const nota4 = 4.0;

  let suma = nota1 + nota2 + nota3 + nota4;
  let promedio = suma / 4;
  let operacion = (nota1 + nota2) * (nota3 + nota4) / 2;

  let resultado = "";
  resultado += "=== ESTADÍSTICAS DE CALIFICACIONES ===\n";
  resultado += "Nota 1: " + nota1 + "\n";
  resultado += "Nota 2: " + nota2 + "\n";
  resultado += "Nota 3: " + nota3 + "\n";
  resultado += "Nota 4: " + nota4 + "\n";
  resultado += "Suma: " + suma.toFixed(2) + "\n";
  resultado += "Promedio: " + promedio.toFixed(2) + "\n";
  resultado += "Operación especial: " + operacion.toFixed(2);
  return resultado;
}
console.log(estadisticasCalificaciones());

