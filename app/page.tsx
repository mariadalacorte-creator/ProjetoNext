import "./home.css";

export default function Home() {

  return (
    <div className="cont">

      <nav>
        <button><a href="/meusPlanos">Meus Planos</a></button>
        <button><a href="/sobre">Sobre</a></button>
      </nav>

      <div className="intro">
        <h1>🤎Férias🤎</h1>
        <mark className="textoMarc">Venha conferir como rolou as minhas férias...</mark>

        <p>Acho importante destacar que essas férias que acabou de passar, é a minha penúltima
          férias escolar pois irei me formas no ensino médio no final desse ano de 2026 🥲</p>

        <h2>No início das férias decidi ficar em casa apenas refletindo sobre tudo que aconteceu no ano que passou,
          agradeci a Deus por ter me acompanhado nessa jornada que se encerrou</h2>

        <h2>➞ Durante as férias me encontrei com meus familiares e algumas amigas</h2>
        <h2>➞ Pratiquei esportes como futebol e vôlei</h2>
        <h2>➞ Pintei uma parte do meu cabelo de azul</h2>
        <h2>➞ Dei uma pequena estudada</h2>
      </div>

      <div className="galeria">
        <img className="img" src="/futebol.jpg" alt="" />
        <img className="img" src="/cabelo.jpg" alt="" />
        <img className="img" src="/volei.webp" alt="" />
      </div>
    </div>
  )
}