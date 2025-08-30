# Clases de equivalencia - esMayorDeEdad

## Clases válidas
- Edad >= 18  -> Clase "mayor" (ej.: 18, 20)
- 0 <= Edad < 18 -> Clase "menor" (ej.: 0, 17)

## Clases inválidas
- Edad negativa (ej.: -1)
- NaN
- null / undefined
- No numérico (ej.: "abc")

## Casos de prueba representativos
- 18 (frontera) -> true
- 17 (frontera) -> false
- 0 -> false
- -1 -> error
- NaN -> error
- null -> error
