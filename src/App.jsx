import { Routes, Route } from 'react-router-dom';
import LandingSkeleton from './pages/landingpage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingSkeleton />} />
    </Routes>
  );
}

export default App;
