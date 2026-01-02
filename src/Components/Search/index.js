import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Poster from '../Poster'

import Header from '../Header'

import './index.css'

class Search extends Component {
  state = {
    moviesData: [],
    apiStatus: 'initial',
    showsearchResult: false,
  }

  componentDidMount() {
    this.setState({apiStatus: 'loading'})
    this.getData()
  }

  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {inputValue} = params
    console.log(inputValue)
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=5230d1f7b27f87d300066fedf70f9821&language=en-US&query=${inputValue}&page=1`,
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

  onClicksearchFailureBtn = () => {
    this.setState({apiStatus: 'loading'}, this.getData)
  }

  loadingView = () => (
    <div className="search-loading-container">
      <Loader type="ThreeDots" height={80} width={80} color="black" />
    </div>
  )

  failureView = () => (
    <div className="search-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure-img"
        className="search-failure-image"
      />
      <h1 className="search-failure-heading">Opps! Something went wrong</h1>
      <p className="search-failure-paragraph">
        {' '}
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="search-failure-btn"
        onClick={this.onClicksearchFailureBtn}
      >
        Retry
      </button>
    </div>
  )

  successView = () => {
    const {moviesData} = this.state
    return (
      <div className="search-success-container">
        {moviesData.length === 0 ? (
          <div className="search-failure-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
              className="search-failure-image"
            />
            <h1 className="search-failure-heading">No movie found</h1>
          </div>
        ) : (
          <ul className="search-list-container">
            {moviesData.map(each => (
              <Poster details={each} key={each.id} />
            ))}
          </ul>
        )}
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
      <div className="search-container">
        <Header />
        {this.apiResult()}
      </div>
    )
  }
}

export default Search
