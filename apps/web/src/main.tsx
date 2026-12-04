import { Component, lazy, StrictMode, Suspense, useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { Alert, Button, Spinner } from './components/ui';
import { useSession } from './lib/store';
import { Login, Register, Welcome } from './pages/Public';
import './styles.css';

const Dashboard = lazy(() => import('./pages/Dashboard')), Route_ = lazy(() => import('./pages/Ruta')), Lesson = lazy(() => import('./pages/Lesson')), Exercises = lazy(() => import('./pages/Exercises')), Exercise = lazy(() => import('./pages/Exercise'));
const Algorithms = lazy(() => import('./pages/Algorithms')), Playground = lazy(() => import('./pages/Playground')), Projects = lazy(() => import('./pages/Projects')), Project = lazy(() => import('./pages/Project')), Assessments = lazy(() => import('./pages/Assessments')), Assessment = lazy(() => import('./pages/Assessment'));
const Tutor = lazy(() => import('./pages/Tutor')), Technologies = lazy(() => import('./pages/Technologies')), Certificates = lazy(() => import('./pages/Certificates')), Verify = lazy(() => import('./pages/Verify')), Profile = lazy(() => import('./pages/Profile')), Admin = lazy(() => import('./pages/Admin'));

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="mx-auto grid max-w-xl gap-4 p-8"><Alert>Algo falló al mostrar esta página. Tu progreso está guardado en el servidor.</Alert><Button onClick={() => location.reload()}>Recargar</Button></div> : this.props.children; }
}
function App() {
  const { user, ready, failed, load } = useSession();
  useEffect(() => { void load(); }, [load]);
  if (failed) return <div className="mx-auto grid max-w-xl gap-4 p-8"><Alert>{failed}</Alert><Button onClick={() => void load()}>Reintentar</Button></div>;
  if (!ready) return <Spinner />;
  return (
    <Suspense fallback={<Spinner />}><Routes>
      <Route path="/verificar/:code" element={<Verify />} />
      {!user ? <><Route path="/" element={<Welcome />} /><Route path="/entrar" element={<Login />} /><Route path="/registro" element={<Register />} /><Route path="*" element={<Navigate to="/entrar" replace />} /></> : (
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} /><Route path="/ruta" element={<Route_ />} /><Route path="/leccion/:slug" element={<Lesson />} /><Route path="/ejercicios" element={<Exercises />} /><Route path="/ejercicio/:slug" element={<Exercise />} />
          <Route path="/algoritmos" element={<Algorithms />} /><Route path="/editor" element={<Playground />} /><Route path="/proyectos" element={<Projects />} /><Route path="/proyecto/:slug" element={<Project />} /><Route path="/evaluaciones" element={<Assessments />} /><Route path="/evaluacion/:slug" element={<Assessment />} />
          <Route path="/profesor" element={<Tutor />} /><Route path="/tecnologias" element={<Technologies />} /><Route path="/certificados" element={<Certificates />} /><Route path="/perfil" element={<Profile />} />{user.role === 'ADMIN' && <Route path="/admin" element={<Admin />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>)}
    </Routes></Suspense>
  );
}
createRoot(document.getElementById('root')!).render(<StrictMode><Boundary><BrowserRouter><App /></BrowserRouter></Boundary></StrictMode>);
