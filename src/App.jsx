import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/features/Layout';
import Home from './pages/Home';
import Apartado1 from './pages/Apartado1';
import Apartado2 from './pages/Apartado2';
import Apartado3 from './pages/Apartado3';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="apartado1" element={<Apartado1 />} />
          <Route path="apartado2" element={<Apartado2 />} />
          <Route path="apartado3" element={<Apartado3 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
