import './index.css'

const Navbar = props => {
  const {historySearchInput} = props

  const handleSearchInput = e => historySearchInput(e)

  return (
    <nav className="navbar">
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png"
          alt="app logo"
        />
      </div>
      <div className="search-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/search-img.png"
          className="search-logo"
          alt="search"
        />
        <input
          type="Search"
          className="input"
          placeholder="Search History"
          onChange={handleSearchInput}
        />
      </div>
    </nav>
  )
}

export default Navbar
