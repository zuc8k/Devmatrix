import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Compare from './pages/Compare';
import LibraryDetails from './pages/LibraryDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="compare" element={<Compare />} />
        <Route path="library/:id" element={<LibraryDetails />} />
      </Route>
    </Routes>
  );
}

export default App;