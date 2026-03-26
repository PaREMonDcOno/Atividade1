import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import  Home from './pages/home'
import Sobre  from './pages/sobre'
import Curio from './pages/curio'
import './App.css'

import './App.css'

function App() {
  const [pagina, setPagina] = useState('home');

  function renderizarPagina() {
    if (pagina === 'home') {
      return <Home />;
    }

    if (pagina === 'sobre') {
      return <Sobre />;
    }

    if (pagina === 'curiosidades') {
      return <Curio />;
    }
  }


  return (
    <div>
      <nav className='navbar'>
        <button onClick={() => setPagina('home')}>Home</button>
        <button onClick={() => setPagina('sobre')}>Sobre</button>
        <button onClick={() => setPagina('curiosidades')}>Curiosidades</button>
      </nav>

      <hr />
      
      {renderizarPagina()}
     <footer>
        <p>&copy; 2026 Minha App. Todos os direitos reservados.</p>
    </footer>
    </div>
    
    
    
  );

   
}

export default App
