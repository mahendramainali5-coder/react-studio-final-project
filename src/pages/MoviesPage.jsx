import CineScopeApp from "../projects/movies/CineScopeApp";

function MoviesPage({ notify }) {
  return (
    <div className="page-enter">
      <CineScopeApp notify={notify} />
    </div>
  );
}

export default MoviesPage;
