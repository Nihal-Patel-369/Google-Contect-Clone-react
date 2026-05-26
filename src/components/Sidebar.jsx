import { NavLink, Link } from "react-router";
const Sidebar = ({ isVisible, isDark, setIsDark }) => {
  

  const navItems = [
    { to: '/', icon: 'bi-people', label: 'Contacts' },
    { to: '/frequent', icon: 'bi-clock-history', label: 'Frequently contacted' },
    { to: '/directory', icon: 'bi-building', label: 'Directory' },
  ];
  const labelItems = [
    { to: '/label/friends', icon: 'bi-bookmark', label: 'Friends' },
    { to: '/label/work', icon: 'bi-briefcase', label: 'Work' },
    { to: '/label/family', icon: 'bi-house-heart', label: 'Family' },
  ];
  return (
    <nav className={`sidebar ${isVisible ? "sidebar-visible" : "sidebar-invisible"}`}>
      <Link to="/new" className="create-btn">
        <i className="bi bi-plus"></i> Create contact
      </Link>
      {navItems.map(it => (
        <NavLink key={it.to} to={it.to} end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className={`bi ${it.icon}`}></i>
          <span>{it.label}</span>
        </NavLink>
      ))}
      <hr className="nav-divider" />
      <div className="nav-section-label">Labels</div>
      {labelItems.map(it => (
        <NavLink key={it.to} to={it.to} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <i className={`bi ${it.icon}`}></i>
          <span>{it.label}</span>
        </NavLink>
      ))}
      <hr className="nav-divider" />
      <NavLink to="/trash" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <i className="bi bi-trash"></i>
        <span>Trash</span>
      </NavLink>
      <NavLink to="/merge" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <i className="bi bi-intersect"></i>
        <span>Merge & fix</span>
      </NavLink>
      <NavLink to="/import" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <i className="bi bi-upload"></i>
        <span>Import</span>
      </NavLink>
      <NavLink to="/export" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <i className="bi bi-download"></i>
        <span>Export</span>
      </NavLink>
      <hr className="nav-divider" />
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={() => setIsDark(!isDark)}
        aria-label="Toggle night mode"
      >
        <span className="theme-toggle-label">
          <i className={`bi ${isDark ? "bi-moon-stars-fill" : "bi-brightness-high-fill"}`}></i>
          <span>Night mode</span>
        </span>
        <span className={`theme-toggle-switch ${isDark ? "active" : ""}`}>
          <span className="theme-toggle-thumb"></span>
        </span>
      </button>
    </nav>
  );
};

export default Sidebar;
