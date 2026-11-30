import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <>
      <Helmet>
        <title>TravelBol | Viajes y turismo</title>
        <meta name="description" content="Descubre destinos turísticos de Bolivia e internacionales, paquetes, hospedaje y asesoramiento para tus vacaciones." />
      </Helmet>
      <main>
        <h1>TravelBol</h1>

        <img src={travel} alt="Paisaje turístico para descubrir con TravelBol" width={845} height={549} fetchPriority="high" />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <Link to="/destino">
        Ver destino destacado
      </Link>

      <br />

      <Link to="/promociones">
        Ver promociones
      </Link>

      </main>
    </>
  );
}

export default Home;
