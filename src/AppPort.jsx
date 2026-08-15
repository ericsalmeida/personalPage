
import './App.css'
import zenit1 from './assets/zenit/zenit1.png'
import zenit2 from './assets/zenit/zenit2.png'
import zenit3 from './assets/zenit/zenit3.png'
import zenit4 from './assets/zenit/zenit4.png'
import zenit5 from './assets/zenit/zenit5.png'
import pacipMenu from './assets/pacIP/menuPrincipal.jpeg'
import pacipComum from './assets/pacIP/imgComum.png'
import pacipGameOver from './assets/pacIP/gameOver.png'
import spot1 from './assets/spot/spot1.jpeg'
import spot2 from './assets/spot/spot2.jpeg'
import spot3 from './assets/spot/spot3.jpeg'
import spot4 from './assets/spot/spot4.jpeg'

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
          <h1>Portfólio</h1>
          <h2>Alguns dos projetos que desenvolvi:</h2>
        </div>
        <div id="projetos">
          <h3>Zenit (TCC ensino médio)</h3>
          <p>
            Controle financeiro com inclusão de despesas e receitas, consultas e recomendações com base em seus gastos ou ganhos via chatbot e dashboards interativos.
          </p>
          <div id="images">
            <img src={zenit1} alt="Zenit" />
            <img src={zenit2} alt="Zenit" />
            <img src={zenit3} alt="Zenit" />
            <img src={zenit4} alt="Zenit" />
            <img src={zenit5} alt="Zenit" />
          </div>
          <div id="descricao">
            <h4>Objetivo</h4>
            <p>
              O Zenit busca melhorar a experiência do usuário com o controle financeiro, oferecendo uma interface intuitiva e recursos avançados de análise de dados. Com ele, é possível acompanhar suas finanças de forma eficiente e tomar decisões mais informadas sobre seus gastos e investimentos.
            </p>
            <h4>Ferramentas utilizadas</h4>
            <p> 
              <code>JavaScript</code>, <code>TypeScript</code>, <code>React</code>, <code>Node.js</code>, <code>Next.js</code>, <code>Supabase</code>
            </p>
            <h4>Link do projeto</h4>
            <ul className="project-links">
              <li>
                <a href="https://github.com/ericsalmeida/zenit-p1" target="_blank" className="project-link">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#github-icon"></use>
                  </svg>
                  GitHub - Zenit
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div id="projetos">
          <h3>PacIP (IP)</h3>
          <p>
            Jogo de entretenimento e desafio com foco em navegação, progressão e telas de menu, game over e cenário principal, pensado para entregar uma experiência leve e dinâmica.
          </p>
          <div id="images">
            <img src={pacipMenu} alt="PacIP menu principal" />
            <img src={pacipComum} alt="PacIP gameplay" />
            <img src={pacipGameOver} alt="PacIP game over" />
          </div>
          <div id="descricao">
            <h4>Objetivo</h4>
            <p>
              O PacIP foi desenvolvido para explorar conceitos de design de jogo, interação visual e ritmo de gameplay, criando uma experiência divertida com foco em identificação de elementos do cenário e feedback ao jogador.
            </p>
            <h4>Ferramentas utilizadas</h4>
            <p>
              <code>Python</code>, <code>Pygame</code>
            </p>
            <h4>Link do projeto</h4>
            <ul className="project-links">
              <li>
                <a href="https://github.com/ericsalmeida/projetoIP" target="_blank" className="project-link">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#github-icon"></use>
                  </svg>
                  GitHub - PacIP
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div id="projetos">
          <h3>Spot</h3>
          <p>
            Dashboard de análise de mercado e negócios para monitorar empresas ativas, taxa de sobrevivência, crescimento e risco em diferentes regiões do Recife.
          </p>
          <div id="images" className="spot-gallery">
            <img src={spot1} alt="Spot página inicial" />
            <img src={spot2} alt="Spot indicadores e métricas" />
            <img src={spot3} alt="Spot gráfico de evolução" />
            <img src={spot4} alt="Spot mapa de potencial por bairro" />
          </div>
          <div id="descricao">
            <h4>Objetivo</h4>
            <p>
              O Spot foi pensado para oferecer uma visão clara e acessível do cenário empresarial local, ajudando na análise da saúde dos negócios, identificação de oportunidades e entendimento do comportamento de mercado por segmento e bairro. A plataforma reúne dados-chave em uma interface intuitiva para facilitar decisões estratégicas.
            </p>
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
