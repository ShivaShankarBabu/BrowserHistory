import './index.css'

const HistoryItem = props => {
  const {historyList, deleteHistory} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = historyList

  const handleDelete = () => deleteHistory(id)

  return (
    <li className="each-history">
      <div className="history">
        <p className="time-accessed">{timeAccessed}</p>
        <img src={logoUrl} className="history-logo" alt="domain logo" />
        <div className="title-url">
          <p className="title">{title}</p>
          <p className="domain-url">{domainUrl}</p>
        </div>
      </div>
      <button
        type="button"
        className="button"
        onClick={handleDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default HistoryItem
