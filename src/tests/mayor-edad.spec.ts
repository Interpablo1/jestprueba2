import { esMayorDeEdad } from '../domain/mayor-edad';

describe('esMayorDeEdad', () => {
  test('18 debe devolver true', () => expect(esMayorDeEdad(18)).toBe(true));
  test('20 debe devolver true', () => expect(esMayorDeEdad(20)).toBe(true));
  test('17 debe devolver false', () => expect(esMayorDeEdad(17)).toBe(false));
  test('0 debe devolver false', () => expect(esMayorDeEdad(0)).toBe(false));

  // errores / casos límite
  test('edad negativa lanza error', () => expect(() => esMayorDeEdad(-1 as any)).toThrow());
  test('NaN lanza error', () => expect(() => esMayorDeEdad(Number.NaN)).toThrow());
  test('null lanza error', () => expect(() => esMayorDeEdad((null as any))).toThrow());
  test('undefined lanza error', () => expect(() => esMayorDeEdad((undefined as any))).toThrow());
  test('string lanza error', () => expect(() => esMayorDeEdad(('abc' as any))).toThrow());
});

test('Infinity lanza error', () => {
  expect(() => esMayorDeEdad(Infinity)).toThrow();
});

test('-Infinity lanza error', () => {
  expect(() => esMayorDeEdad(-Infinity)).toThrow();
});
