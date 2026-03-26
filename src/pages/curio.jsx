import diretor from '../assets/diretor.jpg';
import criador from '../assets/mario.webp';
import '../styles/Curio.css';
function Curio() {
    return (
       <div className="curiosidades">
      <h1>Curiosidades</h1>

      {/* Diretor */}
      <section>
        <h2>🎬 Diretor do filme</h2>
        <p>
          O diretor de “O Poderoso Chefão” é Francis Ford Coppola, um renomado
          cineasta americano conhecido por seu trabalho em filmes icônicos.
        </p>
        <img src={diretor} alt="Diretor do filme" />
      </section>

      {/* Criador */}
      <section>
        <h2>📚 Criador do livro</h2>
        <p>
          O filme é baseado no livro de Mario Puzo, autor que criou a história da
          família Corleone e ajudou no roteiro do filme.
        </p>
        <img src={criador} alt="Criador do livro" />
      </section>

      {/* Prêmios */}
      <section>
        <h2>🏆 Prêmios importantes</h2>
        <ul>
          <li>Oscar de Melhor Filme</li>
          <li>Oscar de Melhor Ator (Marlon Brando)</li>
          <li>Oscar de Melhor Roteiro Adaptado</li>
        </ul>
      </section>

      {/* Fatos */}
      <section>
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
      </section>
    </div>
        

    );
}

export default Curio;