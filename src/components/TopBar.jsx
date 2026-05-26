import { Link } from "react-router";

const TopBar = ({ q, setQ, isVisible, setIsVisible }) => {
  return (
    <div className="topbar">
      <button onClick={() => setIsVisible(!isVisible)} className="menu-btn btn d-none">
        {isVisible ?
          <i className="bi bi-x"></i>
          :
          <i className="bi bi-list"></i>
        }
      </button>
      <Link to="/" className="logo d-flex justify-content-center" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 8, minWidth: 'calc(var(--sidebar-width) - 32px)' }}>
        <img src="/images/contacts.png" alt="" />
      </Link>
      <div className="search-wrap">
        <i className="bi bi-search"></i>
        <input className="search-input" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="topbar-actions">
        <button className="icon-btn" title="Settings"><i className="bi bi-gear"></i></button>
        <button className="icon-btn" title="Apps"><i className="bi bi-grid-3x3-gap"></i></button>
        <button className="avatar-btn">JD</button>
      </div>
    </div>
  );
};

export default TopBar
