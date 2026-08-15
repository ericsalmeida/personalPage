
import './App.css'

function App() {

  return (
    <>
      <ul id="menu">
        <li><a href="../index.html">Home</a></li>
        <li><a href="../portfolio.html">Portfolio</a></li>
        <li><a href="../sobre.html">Sobre</a></li>
      </ul>
      <section id="center">
        <div id="title">
          <h1>Eric Souza de Almeida</h1>
          <h2>Sobre mim</h2>
        </div>

        <div id="descricao" className="sobre-descricao">
          <p>
            Sou uma pessoa tranquila, curiosa e apaixonada por tecnologia. Desde o ensino médio técnico em <code>Desenvolvimento de Sistemas</code>, comecei a me interessar pela área e, ao longo do tempo, fui aprofundando esse fascínio em projetos, estudos e experiências práticas.
          </p>
          <p>
            Atualmente, curso <code>Sistemas de Informação</code> no <code>CIn UFPE</code> e também trabalho com <code>Cloud Computing</code> na Lanlink Informática. Esse contato com a prática me ajuda a conectar teoria e tecnologia em soluções reais, além de ampliar minha visão sobre infraestrutura, automação e inovação.
          </p>
          <p>
            Tenho como principal objetivo me formar e me especializar em <code>Cloud Computing</code> e suas vertentes, buscando sempre aprender novas tecnologias, desenvolver soluções úteis e evoluir profissionalmente dentro da área de TI.
          </p>
        </div>

        <div id="cursoEInteresse" className="sobre-dados">
          <h3>Curso: <span><p>Sistemas de Informação</p></span></h3>
          <h3>Trabalho: <span><p>Cloud Computing na Lanlink Informática</p></span></h3>
          <h3>Interesse: <span><p>Me formar e especializar em Cloud Computing e suas vertentes</p></span></h3>
        </div>

        <div className="habilidades-box">
          <h3>Habilidades</h3>
          <div className="habilidades-lista">
            <span>Python</span>
            <span>Microsoft Azure</span>
            <span>Cloud Computing</span>
            <span>Trabalho em equipe</span>
            <span>Cordialidade</span>
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Conecte-se comigo</h2>
          <p>Minhas Redes:</p>
          <ul>
            <li>
              <a href="https://github.com/ericsalmeida" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/erczk7?igsh=N2ZqcTdnZTFpMWhy&igsi=N2ZqcTdnZTFpMWhy" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#instagram-icon"></use>
                </svg>
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/eric-souza-de-almeida-785723361/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#linkedin-icon"></use>
                </svg>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
