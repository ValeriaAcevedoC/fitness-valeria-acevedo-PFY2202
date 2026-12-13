import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Entrenamientos from './pages/Entrenamientos';
import DetalleEntrenamiento from './pages/DetalleEntrenamiento';
import MiPlan from './pages/MiPlan';
import NoEncontrada from './pages/NoEncontrada';

import PlanProvider from './context/PlanProvider';

import './App.css';

export default function App({
  almacenamiento,
  cacheEntrenamientos,
  cacheDetalle,
}) {
  return (
    <PlanProvider almacenamiento={almacenamiento}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />

        <Route
          path="/entrenamientos"
          element={
            <Entrenamientos cache={cacheEntrenamientos} />
          }
        />

        <Route
          path="/entrenamientos/:id"
          element={
            <DetalleEntrenamiento cache={cacheDetalle} />
          }
        />

        <Route
          path="/mi-plan"
          element={<MiPlan />}
        />

        <Route path="*" element={<NoEncontrada />} />
      </Routes>

      <footer className="pie-pagina">
        <p>ActivaFit | Tu bienestar, tu ritmo</p>
      </footer>
    </PlanProvider>
  );
}