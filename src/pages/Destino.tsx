import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

function Destino() {
  return (
    <>
      <Helmet>
        <title>Salar de Uyuni | TravelBol</title>
        <meta name="description" content="Conoce el Salar de Uyuni, el desierto de sal más grande del mundo, y descubre el efecto espejo en Bolivia con TravelBol." />
      </Helmet>
      <main>
        <h1>Salar de Uyuni</h1>

        <img src={uyuni} alt="Salar de Uyuni, el desierto de sal de Bolivia" width={360} height={140} fetchPriority="high" />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

      </main>
    </>
  );
}

export default Destino;
