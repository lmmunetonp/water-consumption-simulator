document.getElementById('btn-calcular').addEventListener('click', function() {
    const consumoInput = document.getElementById('consumo').value;
    const consumo = parseFloat(consumoInput);

    // Validación básica
    if (isNaN(consumo) || consumo < 0) {
        alert('Por favor, ingresa un número de consumo válido.');
        return;
    }

    // Lógica del cálculo (Tarifa simulada)
    const cuotaBase = 50.00; // Costo fijo mínimo
    const costoPorMetroCubico = 15.50; // Lo que cuesta cada m3
    
    const costoVariable = consumo * costoPorMetroCubico;
    const total = cuotaBase + costoVariable;

    // Mostrar resultados en el HTML
    document.getElementById('costo-variable').innerText = `$${costoVariable.toFixed(2)}`;
    document.getElementById('total-pago').innerText = `$${total.toFixed(2)}`;

    // Quitar la clase 'hidden' de CSS para que se vea la caja de resultados
    document.getElementById('resultado').classList.remove('hidden');
});