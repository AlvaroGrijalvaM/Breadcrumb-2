import {useEffect, useId, useRef, useState} from 'react';
import {Link} from 'react-router-dom';

import logo from '../assets/react.svg';
import userAvatar from '../assets/user_icon.jpg';
import {useAuth} from './AuthContext';

function normalizeText(value){
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function matchesCourse(course, query){
  const normalized=normalizeText(query);
  return (
    normalizeText(course.title).includes(normalized) || normalizeText(course.category).includes(normalized)
  );
}

export default function Navbar({courses, searchQuery='', onSearchChange}){
  const {user, isGuest, logout}=useAuth();
  const [query, setQuery]=useState(searchQuery);
  const [isOpen, setIsOpen]=useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen]=useState(false);
  const searchRef=useRef(null);
  const userMenuRef=useRef(null);
  const listboxId=useId();

  const trimmed=query.trim();
  const results=trimmed ? courses.filter((course) => matchesCourse(course, trimmed)) : [];

  useEffect(() => {
    setQuery(searchQuery)
  }, [searchQuery]);

  useEffect(() => {
    function handlePointerDown(event){
      if (searchRef.current && !searchRef.current.contains(event.target)){
        setIsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)){
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, []);

  function updateSearch(value){
    setQuery(value);
    onSearchChange?.(value);
    setIsOpen(Boolean(value.trim()));
  }

  function handleSelect(course){
    updateSearch(course.title);
    setIsOpen(false);
  }

  function handleLogout(){  /* Modificar para que envie a inicio */
    logout();
    setIsUserMenuOpen(false);
  }

  return(
    <header className="navbar">
      <Link to="/" className="navbar_brand" aria-label="Inicio — Plataforma educativa">
        <img src={logo} alt="" className="navbar_logo" width={36} height={36}/>
        <span className="navbar_brand-text">Plataforma educativa</span>
      </Link>

      <div className="navbar_search" ref={searchRef}>
        <label className="navbar_search-label" htmlFor="course-search">Buscar cursos</label>
        <input
          id="course-search"
          type="search"
          className="navbar_search-input"
          placeholder="Buscar cursos"
          value={query}
          role="combobox"
          aria-expanded={isOpen && results.length > 0}
          aria-controls={listboxId}
          aria-autocomplete="list"
          onChange={(event) => updateSearch(event.target.value)}
          onFocus={() => setIsOpen(Boolean(trimmed))}
        />

        {isOpen && trimmed && (
          <ul id={listboxId} className="navbar_search-results" role="listbox">
            {results.length===0 ? (
              <li className="navbar_search-empty" role="option" aria-selected="false">No se encontraron cursos</li>
            ) : (
              results.map((course) => (
                <li key={course.course_id} role="option" aria-selected="false">
                  <button type="button" className="navbar_search-result" onClick={() => handleSelect(course)}>
                    <span className="navbar_search-result-title">{course.title}</span>
                    <span className="navbar_search-result-meta">
                      <span>{course.category}</span>
                      <span className="navbar_search-result-dot" aria-hidden="true">·</span>
                      <span>{course.level}</span>
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      <nav className="navbar_nav" aria-label="Navegación principal">
        <Link to="/cursos-inscritos" className="navbar_link">Cursos inscritos</Link>
        {isGuest ? (
          <div className="navbar_auth">
            <Link to="/login" className="navbar_btn navbar_btn--login">Iniciar sesion</Link>
            <Link to="/registro" className="navbar_btn navbar_btn--register">Registrarse</Link>
          </div>
        ) : (
          <div className="navbar_user-menu" ref={userMenuRef}>
            <button
              type="button"
              className="navbar_user-trigger"
              aria-expanded={isUserMenuOpen}
              aria-haspopup="true"
              onClick={() => setIsUserMenuOpen((open) => !open)}
            >
              <img src={userAvatar} alt="" className="navbar_user-avatar" width={28} height={28}/>
              <span className="navbar_user-name">{user.firstName} {user.lastName}</span>
            </button>

            {isUserMenuOpen && (
              <div className="navbar_user-dropdown">
                <p className="navbar_user-dropdown-name">{user.firstName} {user.lastName}</p>
                <p className="navbar_user-dropdown-email">{user.email}</p>
                <button type="button" className="navbar_user-logout" onClick={handleLogout}>Cerrar sesión</button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}