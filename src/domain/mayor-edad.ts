/**
 * Retorna true si edad >= 18.
 * Lanza Error para entradas inválidas: null/undefined, no-numérico, NaN, negativo, infinito.
 */
export function esMayorDeEdad(edad: number): boolean {
    if (edad === null || edad === undefined) {
      throw new Error('edad no puede ser null o undefined');
    }
    if (typeof edad !== 'number' || Number.isNaN(edad)) {
      throw new Error('edad debe ser un número válido');
    }
    if (!Number.isFinite(edad)) {
      throw new Error('edad debe ser un número finito');
    }
    if (edad < 0) {
      throw new Error('edad no puede ser negativa');
    }
    return edad >= 18;
  }
  