import {Route, Switch} from 'react-router-dom'

import Popular from './Components/Home'

import TopRated from './Components/Toprated'

import Upcoming from './Components/Upcoming'

import SingleMovieDetails from './Components/SingleMovieDetails'

import Search from './Components/Search'

import NotFound from './Components/NotFound'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={Popular} />
    <Route path="/top-rated" component={TopRated} />
    <Route path="/upcoming" component={Upcoming} />
    <Route path="/movies/:id" component={SingleMovieDetails} />
    <Route path="/search/:inputValue" component={Search} />
    <Route component={NotFound} />
  </Switch>
)

export default App
