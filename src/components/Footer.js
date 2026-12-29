import React from 'react';
import { Link } from 'react-router-dom';
import { GITHUB_USER, SITE_NAME } from '../lib/data';

const Footer = () => (
  <footer className="footer">
    <span>© {new Date().getFullYear()} {SITE_NAME}</span>
    <nav>
      <Link to="/arquivo">Arquivo</Link>
      <a href={`${process.env.PUBLIC_URL}/rss.xml`}>RSS</a>
      <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/willian-meireles/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </nav>
  </footer>
);

export default Footer;
