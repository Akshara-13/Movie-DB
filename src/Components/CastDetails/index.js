import './index.css'

const CastDetails = props => {
  const {details} = props
  const url = `https://image.tmdb.org/t/p/w500${details.profilePath}`
  return (
    <li className="list-element">
      <img src={url} className="castdetails-image" alt="castdetails" />
      <h1 className="castdetails-heading">{details.name}</h1>
      <p className="castdetails-paragraph">{details.character}</p>
    </li>
  )
}
export default CastDetails
