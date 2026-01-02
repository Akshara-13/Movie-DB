import Header from '../Header'

import './index.css'

const NotFound = () => (
  <div className="notfound-container">
    <Header />
    <div className="notfound-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not-found"
        className="notfound-image"
      />
      <h1 className="notfound-heading">Page not found</h1>
      <p className="notfound-paragraph">
        We are sorry,the page you requested could not be found
      </p>
    </div>
  </div>
)
export default NotFound
