import React, { useState, useMemo } from 'react';
import { useAsociados } from '../hooks/useAsociados';
import type { Asociado, PipelineStatus } from '../types';

// Opciones para el filtro <select></select> aca en el componente 
const FILTER_OPTIONS: PipelineStatus[] = [
    "Todos",
   "Prospecto", 
   "Expediente en Construcción", 
   "Pendiente Jurídico",
   "Cartera Activa",
   "Pendiente Cierre de Crédito",
   "Pendiente Firma y Litivo",
   "Pendiente Revisión Abogado",
   "Pendiente Generar Crédito",
   "Desembolsado/Finalizado"
];

const AsociadosList: React.FC = () => {
  const { data: asociados, loading, error } = useAsociados();
  // Estado inicial del filtro y guardar opcion seleccionada
  const [selectedStatus, setSelectedStatus] = useState<PipelineStatus>("Todos");

  const filteredAsociados = useMemo(() => {
    if (selectedStatus === "Todos") {
      // Si se selecciona "Todos" mostrar la lista completa
      return asociados;
    }

    // Filtrar los asociados por el estado_pipeline
    return asociados.filter(
      (asociado) => asociado.estado_pipeline === selectedStatus
    );
  }, [asociados, selectedStatus]);



  //Estados de carga
  if (loading) {
    return <div>Cargando lista de asociados...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Lista de Asociados</h2>
      <div>
        <label htmlFor="pipeline-filter">Estado :</label>
        <select
          id="pipeline-filter"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value as PipelineStatus)}
        >
          {FILTER_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <p>Mostrando {filteredAsociados.length} asociados (Orden alfabético).</p>

      <table border={1}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Identificación</th>
            <th>Estado del Asociado</th>
          </tr>
        </thead>
        <tbody>
          {filteredAsociados.map((asociado) => (
            <tr key={asociado.id}>
              <td>{asociado.Nombre}</td>
              <td>{asociado.Identificación}</td>
              <td>{asociado.estado_pipeline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AsociadosList;