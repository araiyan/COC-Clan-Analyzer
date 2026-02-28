import './MainHeader.css'

export const MainHeader = () => {
  const handleLogoClick = () => {
    window.location.href = '/'
  }

  return (
    <header className="main-header">
        <img src="/website_logo.png" alt="Doom Breaker Logo" className="header-logo" />
        <div className="header-content" onClick={handleLogoClick}>
        </div>
    </header>
  )
}
