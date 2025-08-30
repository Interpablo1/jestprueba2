import { Persona } from './types';

/**
 * Reglas (implementadas exactamente como en el enunciado):
 * 1. estudiante -> NO (false)
 * 2. empleado -> SÍ (true)
 * 3. retirado -> SÍ si no tiene deudas
 * 4. retirado -> NO si tiene deudas
 *
 * Además: validaciones básicas de entrada (persona no nula y ocupación válida).
 */
export function puedeAprobarPrestamo(persona: Persona): boolean {
  if (!persona) {
    throw new Error('persona es requerida');
  }

  const { ocupacion, tieneDeudas } = persona;

  if (ocupacion === 'estudiante') return false;
  if (ocupacion === 'empleado') return true;
  if (ocupacion === 'retirado') return !tieneDeudas;

  throw new Error('ocupacion inválida');
}
