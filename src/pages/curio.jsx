import diretor from '../assets/diretor.jpg';
import criador from '../assets/mario.webp';
import '../styles/Curio.css';
function Curio() {
    return (
      <div className="curio-container">
      <h1>Curiosidades</h1>

      {/* Diretor */}
      <section className="curio-card">
        <img src={diretor} alt="Diretor do filme" />

        <div className="curio-texto">
          <h2>🎬 Diretor do filme</h2>
          <p>
            O diretor de “O Poderoso Chefão” é Francis Ford Coppola, um renomado
            cineasta americano conhecido por seu trabalho em filmes icônicos.
          </p>
        </div>
      </section>

      {/* Criador */}
      <section className="curio-card">
        <img src={criador} alt="Criador do livro" />

        <div className="curio-texto">
          <h2>📚 Criador do livro</h2>
          <p>
            O filme é baseado no livro de Mario Puzo, autor que criou a história da
            família Corleone e ajudou no roteiro do filme.
          </p>
        </div>
      </section>

      {/* Prêmios */}
      <section className="curio-card">
        <div className="curio-texto">
          <h2>🏆 Prêmios importantes</h2>
          <ul>
            <li>Oscar de Melhor Filme</li>
            <li>Oscar de Melhor Ator (Marlon Brando)</li>
            <li>Oscar de Melhor Roteiro Adaptado</li>
          </ul>
        </div>
      </section>

      {/* Fatos */}
      <section className="curio-card">
        <div className="curio-texto">
          <h2>🎬 Fatos interessantes</h2>
          <ul>
            <li>O filme é considerado um dos melhores de todos os tempos.</li>
            <li>Marlon Brando recusou o Oscar como forma de protesto.</li>
            <li>O estúdio não queria Al Pacino como Michael, mas o diretor insistiu.</li>
            <li>O gato na cena de Vito Corleone foi improvisado.</li>
            <li>Teve baixo orçamento e virou um enorme sucesso.</li>
          </ul>
          <a href="https://pt.wikipedia.org/wiki/The_Godfather" target="_blank" rel="noopener noreferrer">
            Mais informações em wikipedia
          </a>
        </div>
      </section>
    </div>

    );
}

export default Curio;