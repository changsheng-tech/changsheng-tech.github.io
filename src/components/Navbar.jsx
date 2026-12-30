import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="返回首页">
          <img
            className="brand-logo"
            src={import.meta.env.BASE_URL + 'brand/logo-horizontal.png'}
            alt="长生"
          />
        </Link>
        <nav className="nav-links" aria-label="主导航">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            首页
          </NavLink>
          <NavLink to="/archive" className={({ isActive }) => (isActive ? 'active' : '')}>
            数据归档
          </NavLink>
          <NavLink to="/pricing" className={({ isActive }) => (isActive ? 'active' : '')}>
            定价
          </NavLink>
          <Link to="/pricing#consult" className="nav-cta">
            50 元咨询
          </Link>
        </nav>
      </div>
    </header>
  )
}
