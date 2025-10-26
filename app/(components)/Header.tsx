'use client';
import ThemeToggle from './ThemeToggle';

export default function Header(){
  return (
    <header>
      <div className="container row">
        <div className="brand">
          <img src="/logo.png" alt="Seailles logo" />
          <strong>Seailles Limited</strong>
        </div>
        <nav style={{display:'flex',gap:12,alignItems:'center'}}>
          <a href="#services">Services</a>
          <a href="#apps">Apps</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <ThemeToggle/>
        </nav>
      </div>
    </header>
  );
}
