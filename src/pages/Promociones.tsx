import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

function Promociones() {
  return (
    <>
      <Helmet>
        <title>Promociones de temporada | TravelBol</title>
        <meta name="description" content="Explora promociones de viaje a Uyuni, Cusco, Río de Janeiro y Cartagena con TravelBol." />
      </Helmet>
      <main>
        <h1>Promociones de Temporada</h1>

        <img src={promocion} alt="Promoción de viajes a destinos turísticos" width={1108} height={980} fetchPriority="high" />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

      </main>
    </>
  );
}

export default Promociones;
