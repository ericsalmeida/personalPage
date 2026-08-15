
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
          <h2>Apresentando...</h2>
        </div>
        <div>
          <p>
            Um cara tranquilo fascinado por tecnologia e tudo oque ela pode oferecer. Tenho oringens na TI devido experiências no ensino médio técnico em <code>Desenvolvimento de Sistemas</code> e, atualmente, curso <code>Sistemas de Informação</code> no <code>CIn UFPE</code> enquanto trabalho com <code>Cloud Computing</code> na Lanlink Informática. Estou sempre em busca de novos conhecimentos e experiências.
          </p>
        </div>
        <div id="cursoEInteresse">
          <h3>Curso: <span><p>Sistemas de Informação</p></span></h3>
          <h3>Interesse: <span><p>Me formar e especializar em Cloud Computing e suas vertentes</p></span></h3>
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
