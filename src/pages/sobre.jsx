import assets from '../assets/perso1.jpg';
import asets from '../assets/perso2.avif';
import sonny from '../assets/perso3.jpg';
import '../styles/sobre.css';
function Sobre() {
  return (
    
     <div className="sobre-container">
      <h1>Personagens Principais</h1>

      <section className="personagem-card">
        <img src={assets} alt="Imagem do personagem Don Vito Corleone" />

        <div className="personagem-texto">
          <h2>Don Vito Corleone</h2>
          <p>
            Don Vito Corleone é o líder da família mafiosa Corleone, um chefe respeitado
            no mundo do crime em Nova York. Ele é conhecido por sua sabedoria, lealdade
            e capacidade de tomar decisões difíceis.
          </p>
        </div>
      </section>

      <section className="personagem-card">
        <img src={asets} alt="Imagem do personagem Michael Corleone" />

        <div className="personagem-texto">
          <h2>Michael Corleone</h2>
          <p>
            Michael Corleone é o filho de Don Vito Corleone e um dos personagens centrais
            da história. No início, ele tenta ficar longe dos negócios da família, mas
            acaba sendo puxado para esse mundo após um atentado contra seu pai.
          </p>
        </div>
      </section>

      <section className="personagem-card">
        <img src={sonny} alt="Imagem do personagem Sonny Corleone" />

        <div className="personagem-texto">
          <h2>Sonny Corleone</h2>
          <p>
            Sonny Corleone é o filho de Don Vito Corleone e um dos personagens centrais
            da história. Ele é conhecido por sua paixão e impulsividade, o que o leva a
            tomar decisões arriscadas.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Sobre;