import {useState} from 'react'
import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import SearchResults from './components/SearchResults'
import MovieDetails from './components/MovieDetails'

import './App.css'

const App = () => {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div>
      {/* Global Navbar */}
      <Navbar onSearch={setSearchQuery} />

      {/* If search query exists, show SearchResults page */}
      {searchQuery ? (
        <SearchResults query={searchQuery} onClear={() => setSearchQuery('')} />
      ) : (
        <Switch>
          <Route exact path="/" render={() => <Popular />} />
          <Route exact path="/top-rated" render={() => <TopRated />} />
          <Route exact path="/upcoming" render={() => <Upcoming />} />
          <Route exact path="/movie/:id" render={() => <MovieDetails />} />
        </Switch>
      )}
    </div>
  )
}

export default App
