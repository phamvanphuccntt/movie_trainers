import { useEffect, useState } from 'react'
import Header from './component/Header.jsx'
import Banner from './component/Banner.jsx'
import MovieList from './component/MovieList.jsx'
import MovieSearch from './component/MovieSearch.jsx'

function App() {
  const [movie, setMovie] = useState([]);
  const [topRates, setTopRates] = useState([]);
  const [movieSearch, setMovieSearch] = useState([]);

  const handleSearch = async (searchQuery) => {
    try {
      if (!searchQuery) {
        setMovieSearch([]);
        return;
      }

      const url = `https://api.themoviedb.org/3/search/movie?query=${searchQuery}&include_adult=false&language=vi&page=1`;
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        }
      };
      const res = await fetch(url, options);
      const data = await res.json();
      console.log('Search results:', data.results);
      setMovieSearch(data.results);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  }

  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        }
      };

      const url = 'https://api.themoviedb.org/3/movie/popular?language=vi&page=1';
      const url2 = 'https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1';
      const [res1, res2] = await Promise.all([fetch(url, options), fetch(url2, options)]);
      const data1 = await res1.json();
      const data2 = await res2.json();
      setMovie(data1.results);
      setTopRates(data2.results);
    }
    fetchMovie();
  }, [])
  return (
    <>
      <div className="bg-black pb-10">
        <Header onSearch={handleSearch} />
        <Banner />
        {movieSearch.length > 0 ? <MovieSearch title='Phim Tìm Kiếm' data={movieSearch} /> :
          <>
            <MovieList title="Phim HOT" data={movie} />
            <MovieList title="Phim Đề Cử" data={topRates} />
          </>
        }
      </div>

    </>
  )
}

export default App
