import {Link} from 'react-router-dom'
import './index.css'

const Poster = props => {
  const {details} = props
  const {title, voteAverage, posterPath, id} = details
  const url = `https://image.tmdb.org/t/p/w500${posterPath}`
  const path = `/movies/${id}`
  return (
    <li className="list-element">
      <img src={url} className="poster-image" alt="poster" />
      <h1 className="poster-heading">{title}</h1>
      <p className="poster-paragraph">Rating {voteAverage}</p>
      <Link to={path}>
        <button className="poster-btn">View Details</button>
      </Link>
    </li>
  )
}
export default Poster
