// src/App.tsx
import React, { useState } from 'react';
import { esMayorDeEdad } from './domain/mayor-edad';
import { puedeAprobarPrestamo } from './domain/prestamo';
import { Persona } from './domain/types';

function App() {
  const [edad, setEdad] = useState<number | ''>('');
  const [ocupacion, setOcupacion] = useState<'estudiante'|'empleado'|'retirado'>('estudiante');
  const [deudas, setDeudas] = useState(false);
  const [msg, setMsg] = useState<string>('');

  return (
    <div style={{ padding: 20 }}>
      <h1>Demo funciones</h1>

      <div style={{ marginBottom: 16 }}>
        <h3>esMayorDeEdad</h3>
        <input
          type="number"
          value={edad}
          onChange={(e) => setEdad(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="edad"
        />
        <button onClick={() => {
          try {
            setMsg(String(esMayorDeEdad(edad as number)));
          } catch (err: any) {
            setMsg(err.message);
          }
        }}>Probar</button>
        <div>Resultado: {msg}</div>
      </div>

      <div>
        <h3>puedeAprobarPrestamo</h3>
        <select value={ocupacion} onChange={(e) => setOcupacion(e.target.value as any)}>
          <option value="estudiante">estudiante</option>
          <option value="empleado">empleado</option>
          <option value="retirado">retirado</option>
        </select>
        <label style={{ marginLeft: 8 }}>
          <input type="checkbox" checked={deudas} onChange={e => setDeudas(e.target.checked)} /> Tiene deudas
        </label>
        <button onClick={() => {
          try {
            const persona: Persona = { edad: typeof edad === 'number' ? edad : 30, ocupacion, tieneDeudas: deudas };
            setMsg(String(puedeAprobarPrestamo(persona)));
          } catch (err: any) {
            setMsg(err.message);
          }
        }}>Probar préstamo</button>
        <div>Resultado: {msg}</div>
      </div>
    </div>
  );
}

export default App;
