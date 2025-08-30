import { puedeAprobarPrestamo } from '../domain/prestamo';
import { Persona } from '../domain/types';

describe('puedeAprobarPrestamo', () => {
  test('estudiante sin deudas -> NO', () => {
    const p: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  test('estudiante con deudas -> NO', () => {
    const p: Persona = { edad: 19, ocupacion: 'estudiante', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  test('empleado con deudas -> SÍ', () => {
    const p: Persona = { edad: 30, ocupacion: 'empleado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('empleado sin deudas -> SÍ', () => {
    const p: Persona = { edad: 25, ocupacion: 'empleado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('retirado sin deudas -> SÍ', () => {
    const p: Persona = { edad: 70, ocupacion: 'retirado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('retirado con deudas -> NO', () => {
    const p: Persona = { edad: 70, ocupacion: 'retirado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  // errores
  test('persona nula lanza error', () => {
    expect(() => puedeAprobarPrestamo((null as any))).toThrow();
  });

  test('ocupación inválida lanza error', () => {
    const p = { edad: 40, ocupacion: ('otro' as any), tieneDeudas: false } as any;
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });
});
