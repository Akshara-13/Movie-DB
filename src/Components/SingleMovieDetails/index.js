import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import CastDetails from '../CastDetails'

import './index.css'

class SingleMovieDetails extends Component {
  state = {movieData: [], apiStatus: 'initail', castData: []}

  componentDidMount() {
    this.setState({apiStatus: 'loading'})
    this.getData()
  }

  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log(id)
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=5230d1f7b27f87d300066fedf70f9821&language=en-US`,
    )
    const data = await response.json()
    const castResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=5230d1f7b27f87d300066fedf70f9821&language=en-US`,
    )
    const dataOfCast = await castResponse.json()
    if (response.ok) {
      const updattedData = {
        adult: data.adult,
        backdropPath: data.backdrop_path,
        belongsToCollection: data.belongs_to_collection,
        budget: data.budget,
        geners: data.geners,
        homepage: data.homepage,
        id: data.id,
        originalLanguage: data.original_language,
        originalTitle: data.original_title,
        originCountry: data.origin_country,
        originLanguage: data.origin_language,
        originTitle: data.origin_title,
        overview: data.overview,
        popularity: data.popularity,
        posterPath: data.poster_path,
        productionCompanies: data.production_companies,
        productionCountries: data.production_countries,
        releaseDate: data.release_date,
        revenue: data.revenue,
        runtime: data.runtime,
        spokenLanguages: data.spoken_languages,
        status: data.status,
        tagline: data.tagline,
        title: data.title,
        video: data.video,
        voteAverage: data.vote_average,
        voteCount: data.vote_count,
      }
      const updattedCastData = dataOfCast.cast.map(each => ({
        adult: each.adult,
        character: each.character,
        creditId: each.credit_id,
        gender: each.gender,
        id: each.id,
        knownForDepartment: each.known_for_department,
        name: each.name,
        order: each.order,
        originalName: each.original_name,
        popularity: each.popularity,
        profilePath: each.profile_path,
      }))
      this.setState({
        movieData: updattedData,
        apiStatus: 'success',
        castData: updattedCastData,
      })
    } else {
      this.setState({apiStatus: 'failure'})
    }
  }

  onClickmoviepageFailureBtn = () => {
    this.setState({apiStatus: 'loading'}, this.getData)
  }

  loadingView = () => (
    <div className="moviepage-loading-container">
      <Loader type="ThreeDots" height={80} width={80} color="black" />
    </div>
  )

  failureView = () => (
    <div className="moviepage-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure"
        className="moviepage-failure-image"
      />
      <h1 className="moviepage-failure-heading">Opps! Something went wrong</h1>
      <p className="moviepage-failure-paragraph">
        {' '}
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="moviepage-failure-btn"
        onClick={this.onClickmoviepageFailureBtn}
      >
        Retry
      </button>
    </div>
  )

  successView = () => {
    const {movieData, castData} = this.state
    const url = `https://image.tmdb.org/t/p/w500${movieData.posterPath}`

    return (
      <div className="moviepage-success-container">
        <h1 className="movie-heading">Movie details</h1>
        <div className="movie-details-card">
          <h1 className="movie-heading" style={{color: 'white'}}>
            {movieData.title}
          </h1>
          <img src={url} alt="movieImage" className="movie-img" />
          <p className="movie-paragraph">Rating {movieData.voteAverage}</p>
          <p className="movie-paragraph">{movieData.runtime}</p>
          <p className="movie-paragraph">{movieData.releaseDate}</p>
          <p className="movie-paragraph">{movieData.geners}</p>
          <p className="movie-paragraph">{movieData.overview}</p>
        </div>
        <h1>Cast details</h1>
        <ul className="moviepage-list-container">
          {castData.map(each => (
            <CastDetails details={each} key={each.id} />
          ))}
        </ul>
      </div>
    )
  }

  apiResult = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case 'loading':
        return this.loadingView()
      case 'success':
        return this.successView()
      case 'failure':
        return this.failureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="moviepage-container">
        <Header />
        {this.apiResult()}
      </div>
    )
  }
}
export default SingleMovieDetails
