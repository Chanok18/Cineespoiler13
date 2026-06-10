import { useMovies } from "../hooks/useMovies"
import type { Movie } from "../types/movie"
import Button from "../components/ui/Button"

function Home() {
  const { data, isLoading } = useMovies()

  if (isLoading) {
    return <h2>Cargando películas...</h2>
  }

  const handleClick = () => {
    alert("🎬 Próximamente iremos al catálogo de películas")
  }

  return (
    <div className="container">

      <section className="hero">

        <div className="hero-content">

          <span className="badge">
            E-commerce de tickets de cine
          </span>

          <h1>
            Compra tickets para tus películas favoritas.
          </h1>

          <p>
            CineSpoilerS es una aplicación moderna construida con
            React, TypeScript, Tailwind y una arquitectura escalable.
          </p>

          <Button
            text="Ver películas"
            onClick={handleClick}
          />

        </div>

      </section>

      <h2 className="section-title">
        Películas destacadas
      </h2>

      <div className="movie-grid">

        {data?.slice(0, 8).map((movie: Movie) => (

          <div
            key={movie.id}
            className="movie-card"
          >

            <img
              src={movie.image?.medium}
              alt={movie.name}
            />

            <h3>{movie.name}</h3>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Home