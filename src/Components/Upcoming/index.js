import {Component} from 'react'

import Loader from 'react-loader-spinner'
import Header from '../Header'

import Poster from '../Poster'

import './index.css'

class Upcoming extends Component {
  state = {
    moviesData: [],
    apiStatus: 'initial',
    showSearchResult: false,
  }

  componentDidMount() {
    this.setState({apiStatus: 'loading'})
    this.getData()
  }

  getData = async () => {
    const response = await fetch(
      'https://api.themoviedb.org/3/movie/upcoming?api_key=5230d1f7b27f87d300066fedf70f9821&language=en-US&page=1',
    )
    const data = await response.json()
    if (response.ok) {
      const updattedData = data.results.map(each => ({
        adult: each.adult,
        backdropPath: each.backdrop_path,
        generIds: each.gener_ids,
        id: each.id,
        originalLanguage: each.original_language,
        originalTitle: each.original_title,
        overview: each.overview,
        popularity: each.popularity,
        posterPath: each.poster_path,
        releaseDate: each.release_date,
        title: each.title,
        video: each.video,
        voteAverage: each.vote_average,
        voteCount: each.vote_count,
      }))
      this.setState({moviesData: updattedData, apiStatus: 'success'})
    } else {
      this.setState({apiStatus: 'failure'})
    }
  }

  onClickupcomingFailureBtn = () => {
    this.setState({apiStatus: 'loading'}, this.getData)
  }

  onClickSearch = () => {
    this.setState({showSearchResult: true})
  }

  loadingView = () => (
    <div className="upcoming-loading-container">
      <Loader type="ThreeDots" height={80} width={80} color="black" />
    </div>
  )

  failureView = () => (
    <div className="upcoming-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure-img"
        className="upcoming-failure-image"
      />
      <h1 className="upcoming-failure-heading">Opps! Something went wrong</h1>
      <p className="upcoming-failure-paragraph">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="upcoming-failure-btn"
        onClick={this.onClickupcomingFailureBtn}
      >
        Retry
      </button>
    </div>
  )

  successView = () => {
    const {moviesData} = this.state

    return (
      <div className="upcoming-success-container">
        <ul className="upcoming-list-container">
          {moviesData.map(each => (
            <Poster details={each} key={each.id} />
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
      <div className="upcoming-container">
        <Header />
        {this.apiResult()}
      </div>
    )
  }
}
export default Upcoming
