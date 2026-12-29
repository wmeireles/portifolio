import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaGithub, FaRss, FaSearch } from 'react-icons/fa';
import Search from './Search';
import { GITHUB_USER, SITE_NAME } from '../lib/data';

const links = [
  ['/', 'Blog'],
  ['/newsletter', 'Newsletter'],
  ['/projetos', 'Projetos'],
  ['/sobre', 'Sobre'],
  ['/arquivo', 'Arquivo'],
  ['/tags', 'Tags'],
  ['/contato', 'Contato'],
];

function savedTheme() {
  try { return localStorage.getItem('theme') || 'system'; } catch { return 'system'; }
}

const Header = () => {
  const [theme, setTheme] = useState(savedTheme);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  const closeSearch = useCallback(() => setSearch(false), []);

  useEffect(() => {
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">{SITE_NAME}</Link>
        <button className="icon menu-button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><FaBars /></button>
        <nav className={menu ? 'nav open' : 'nav'}>
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
        <div className="tools">
          <button className="search-button" onClick={() => setSearch(true)} aria-label="Buscar">
            <FaSearch /> <kbd>Ctrl K</kbd>
          </button>
          <a className="icon" href={`${process.env.PUBLIC_URL}/rss.xml`} aria-label="RSS"><FaRss /></a>
          <a className="icon" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <select aria-label="Tema" value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
            <option value="system">Sistema</option>
          </select>
        </div>
      </div>
      {search && <Search onClose={closeSearch} />}
    </header>
  );
};

export default Header;
