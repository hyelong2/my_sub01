import React from 'react';
import './Main01.css';

const Main01 = ({ onNavigate }) => { // App에서 보낸 함수를 받습니다.
  return (
    <div className="main-page">
      <header className="header">
        <div className="header-left">
          <img src="/img/logo.png" alt="SCENE ONE Logo" className="logo-img" />
          <span className="brand-text">Entertainment</span>
        </div>
        <nav className="header-right">
          <span className="nav-menu" onClick={() => onNavigate(1)}>COMPANY</span>
          <span className="nav-menu" onClick={() => onNavigate(2)}>ARTIST</span>
          <span className="nav-menu" onClick={() => onNavigate(3)}>COMMUNITY</span>
        </nav>
      </header>

      <section className="content-container">
        <div className="side-text-box">
          <span className="rotated-text">The First Scene, The Best Actor</span>
        </div>
        <div className="hero-img-box">
          <img src="/img/main.png" alt="Main Artist" className="main-hero-img" />
        </div>
      </section>
    </div>
  );
};

export default Main01;