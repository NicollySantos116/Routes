import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Servicos from './pages/Servicos/Servicos';
import Contato from './pages/Contato/Contato';
import Extra from './pages/Extra/Extra';

function App() {
  return (
    <>
      <Navbar />

      <main style={{ padding: '20px' }}>
        <Home />
        <Sobre />
        <Servicos />
        <Contato />
        <Extra />
      </main>

      <Footer />
    </>
  );
}

export default App;