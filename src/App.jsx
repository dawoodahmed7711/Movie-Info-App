import { useState } from 'react'
import './App.css'
import AftertheEarth from './assets/after the earth.jpg'
import alice from './assets/alice in borderland.jpg'
import game from './assets/game of thrones.jpg'
import inter from './assets/interstller.jpg'
import you from './assets/YOU.jpg'
import squid from './assets/Squid Game.jpg'
import peaky from './assets/peaky blinder.jpg'
import last from './assets/last of us.jpg'
function App() {
    const [data ,setData] = useState("")
    const [show , showDiv] = useState(false)
    const [movie ,setMovie] = useState(null)
    const getdata = async()=> {
       let Api_key = "16ce715";
    let API  = `https://www.omdbapi.com/?t=${data}&apikey=${Api_key}`;
    const response = await fetch(API);
    const result = await response.json();
    if(result.Response === "False") {
      setData("")
      showDiv(false)
      alert("Movie not found")
      return;
    }
   setMovie(result)
    setData("")
    showDiv(true)
   console.log(result)
  
    }
    const actorsArray = movie?.Actors?.split(",")
  return (
    <>
          <nav className="navbar">
      <div className="nav-left">
        <h1 className="logo-text">MovieHub</h1>
       <button className='img'><i class="fa-brands fa-dropbox"></i></button>
      </div>

      <div className="nav-right">
        <input type="text" 
        placeholder="Search movies..."
        spellCheck = "false"
        value={data} 
        onChange={(e)=>setData(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
                getdata()
                showDiv(true)
          }
         }} />
        
      </div>
    </nav>
 <div className="hero-section">
  <h2>NOW SHOWING</h2>
  <h3>Discover the most acclaimed films of our generation</h3>
</div>
  

  <div className="movies-section">
  <div className="movie-card">
    <img src={AftertheEarth} alt="movie" />
    <div className="movie-info">
      <p className="year">2024</p>
      <p className="rating">⭐ 8.7</p>
    </div>
  </div>

  <div className="movie-card">
    <img src={alice} alt="movie" />
    <div className="movie-info">
      <p className="year">2023</p>
      <p className="rating">⭐ 8.5</p>
    </div>
  </div>

  <div className="movie-card">
    <img src={game} alt="movie" />
    <div className="movie-info">
      <p className="year">2022</p>
      <p className="rating">⭐ 8.9</p>
    </div>
  </div>

  <div className="movie-card">
    <img src={inter} alt="movie" />
    <div className="movie-info">
      <p className="year">2021</p>
      <p className="rating">⭐ 8.3</p>
    </div>
  </div>

  <div className="movie-card">
    <img src= {you} alt="movie" />
    <div className="movie-info">
      <p className="year">2020</p>
      <p className="rating">⭐ 8.6</p>
    </div>
  </div>
  <div className="movie-card">
    <img src= {squid} alt="movie" />
    <div className="movie-info">
      <p className="year">2016</p>
      <p className="rating">⭐ 8.6</p>
    </div>
  </div>
  <div className="movie-card">
    <img src= {peaky} alt="movie" />
    <div className="movie-info">
      <p className="year">2020</p>
      <p className="rating">⭐ 8.6</p>
    </div>
  </div>
    <div className="movie-card">
    <img src= {last} alt="movie" />
    <div className="movie-info">
      <p className="year">2019</p>
      <p className="rating">⭐ 8.6</p>
    </div>
  </div>
</div>
  <footer className="footer">
  <p>Enjoy Your Favorite Movie with Pop Corns</p>
</footer>
{show && (<div className="overlay-div">
  <button className='back'
  onClick={()=>showDiv(false)}>👈Back</button>
<div class="movie-detail">

  <div class="movie-left">
    <img src={movie?.Poster} alt="Movie Poster"></img>
  </div>

  <div class="movie-right">
    <div class="movie-top">
      <span class="tag">{movie?.Genre}</span>
      <span class="rating"><i class="fas fa-star"></i> {movie?.Ratings[0].Value}</span>
    </div>

    <h1 class="movie-title">{movie?.Title}</h1>

    <div class="info-cards">
      <div class="info-box">
        <i class="fas fa-calendar-alt"></i>
        <div>
          <p class="label">Release Date</p>
          <p class="value">{movie?.Released}</p>
        </div>
      </div>

      <div class="info-box">
        <i class="fas fa-user"></i>
        <div>
          <p class="label">Director</p>
          <p class="value">{movie?.Director}</p>
        </div>
      </div>
    </div>

    <div class="section">
      <h3><i class="fas fa-align-left"></i> Synopsis</h3>
      <p>
        {movie?.Plot}
      </p>
    </div>

    <div class="section">
      <h3><i class="fas fa-users"></i> Top Cast</h3>
      <div class="cast-list">
        <span>{actorsArray?.[0]?.trim()}</span>
        <span>{actorsArray?.[1]?.trim()}</span>
        <span>{actorsArray?.[2]?.trim()}</span>
        
      </div>
    </div>
  <p  className='end'>Enjoy Your Movies with Pop Corns</p>
  </div>

</div>
</div>
)}
    </>
  )
}

export default App
