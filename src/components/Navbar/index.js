// src/components/Navbar.js
import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {CiSearch} from 'react-icons/ci'
import './index.css'

const Navbar = ({onSearch}) => {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const history = useHistory()

  const handleSearch = () => {
    if (!query.trim()) return
    onSearch(query)
    setQuery('')
    setMenuOpen(false)
    setSearchOpen(false)
    history.push('/')
  }

  const handleKeyPress = e => e.key === 'Enter' && handleSearch()

  return (
    <header className="navbar">
      <div className="logo">
        <h1>movieDB</h1>
      </div>

      <div className="mobile-icons">
        <button
          type="button"
          className="mobile-search-icon"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Toggle search"
        >
          <CiSearch size={24} />
        </button>
        <button
          type="button"
          className="mobile-menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <IoMdClose size={28} /> : <GiHamburgerMenu size={28} />}
        </button>
      </div>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Popular
        </Link>
        <Link to="/top-rated" onClick={() => setMenuOpen(false)}>
          Top Rated
        </Link>
        <Link to="/upcoming" onClick={() => setMenuOpen(false)}>
          Upcoming
        </Link>
      </nav>

      <div className={`search-container ${searchOpen ? 'open' : ''}`}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button type="button" onClick={handleSearch}>
          Search
        </button>
      </div>
    </header>
  )
}

export default Navbar
