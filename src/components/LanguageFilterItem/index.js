import './index.css'

const LanguageFilterItem = props => {
  const {filterDetails, onChangeLanguage, isActive} = props
  const {id, language} = filterDetails

  const onClickLanguage = () => {
    onChangeLanguage(id)
  }

  const activeClass = isActive ? 'active-filter' : ''

  return (
    <li className="filter-item">
      <button
        type="button"
        className={`filter-button ${activeClass}`}
        onClick={onClickLanguage}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
