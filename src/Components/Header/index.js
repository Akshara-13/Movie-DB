import {Component} from 'react'

import {Link, withRouter} from 'react-router-dom'

import './index.css'

class Header extends Component {
  state = {inputValue: ''}

  onChangeInput = event => {
    this.setState({inputValue: event.target.value, showSearchResult: false})
  }

  onClickSearch = () => {
    const {history} = this.props
    const {inputValue} = this.state
    const path = `/search/${inputValue}`
    history.replace(path)
  }

  render() {
    const {inputValue, showOptions} = this.state
    return (
      <nav className="nav-container">
        <div className="nav-card">
          <Link to="/">
            <h1 className="nav-heading">movieDB</h1>
          </Link>
          <div className="input-container">
            <input
              type="text"
              placeholder="search"
              value={inputValue}
              onChange={this.onChangeInput}
              className="input"
            />
            <button className="search-btn" onClick={this.onClickSearch}>
              Search
            </button>
          </div>
        </div>
        <div className="nav-button-container">
          <Link to="/">
            <button className="nav-button">Popular</button>
          </Link>
          <Link to="/top-rated">
            <button className="nav-button">Top Rated</button>
          </Link>
          <Link to="/upcoming">
            <button className="nav-button">UpComing</button>
          </Link>
        </div>
      </nav>
    )
  }
}
export default withRouter(Header)
