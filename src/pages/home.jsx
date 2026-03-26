import assets from '../assets/chefe.jpg';
import '../styles/home.css';
function Home() {
  return (
    <div className="home-container">
      <h1>O Poderoso Chefão</h1>

      <section className='home-card'>
        <img src={assets} alt="Imagem do Poderoso Chefão" />

      <div className='home-texto'>
        <p>
        “O Poderoso Chefão” conta a história da poderosa família mafiosa Corleone,
        liderada por Don Vito Corleone, um chefe respeitado no mundo do crime em Nova York.
        </p>

        <p>
        A trama gira em torno de seu filho Michael Corleone, que no início tenta
        ficar longe dos negócios da família. Porém, após um atentado contra seu pai
        e o aumento das tensões entre famílias rivais, Michael acaba sendo puxado
        para esse mundo.
       </p>

        <p>
        Ao longo do filme, ele passa por uma grande transformação — de jovem distante
        da máfia para alguém cada vez mais envolvido e estratégico, assumindo um papel
        central dentro da família.
        </p>
        </div>
      </section>
    </div>
  );
}

export default Home;