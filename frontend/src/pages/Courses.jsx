import {useState} from 'react';

import Breadcrumb from '../components/Breadcrumb';
import {useAuth} from '../components/AuthContext';
import {courses as courseArray} from '../database/coursesData';

const CATEGORIES=[
  {value: null, label: 'Todos'},
  {value: 'Programacion', label: 'Programación'},
  {value: 'Diseño gráfico', label: 'Diseño gráfico'},
  {value: 'Modelado 3D', label: 'Modelado 3D'}
];

const LEVELS=[
  {value: null, label: 'Todos'},
  {value: 'Principiante', label: 'Principiante'},
  {value: 'Intermedio', label: 'Intermedio'},
  {value: 'Avanzado', label: 'Avanzado'}
];

function levelBadgeClass(level){
  const key=level?.toLowerCase() ?? '';
  if (key==='principiante') return 'badge--level-principiante';
  if (key==='intermedio') return 'badge--level-intermedio';
  if (key==='avanzado') return 'badge--level-avanzado';
  return '';
};

function normalizeText(value){
  return value .toLowerCase() .normalize('NFD') .replace(/\p{Diacritic}/gu, '');
};

function matchesSearch(course, query){
  const normalized=normalizeText(query.trim());
  if (!normalized) return true
  return (normalizeText(course.title).includes(normalized) || normalizeText(course.category).includes(normalized));
};

export default function Courses({searchQuery=''}){
  const {isAdmin}=useAuth();
  const [categoryFilter, setCategoryFilter]=useState(null);
  const [levelFilter, setLevelFilter]=useState(null);

  const filteredCourses=courseArray.filter((course) => {
    if (categoryFilter && course.category!==categoryFilter) return false;
    if (levelFilter && course.level!==levelFilter) return false;
    if (!matchesSearch(course, searchQuery)) return false;
    return true;
  });

  return(
    <div className="courses-page">
      <header className="page-header">
        <h1 className="page-header_title">Cursos en línea</h1>
        <p className="page-header_subtitle">
          Explora programación, diseño y modelado 3D. Filtra por categoría y nivel para encontrar tu próximo curso.
        </p>
      </header>
      
      {isAdmin && (
        <p className="page-notice page-notice--admin">
          Vista de administrador: puedes gestionar el catálogo de cursos.
        </p>
      )}

      <Breadcrumb
        categoryFilter={categoryFilter}
        levelFilter={levelFilter}
        onCategoryChange={setCategoryFilter}
        onLevelChange={setLevelFilter}
      />

      <div className="courses-layout">
        <section aria-label="Catálogo de cursos">
          <p className="courses-count">
            Mostrando <strong>{filteredCourses.length}</strong> de{' '}
            <strong>{courseArray.length}</strong> cursos
          </p>

          <div className="courses-grid">
            {filteredCourses.length===0 ? (
              <div className="courses-grid_empty">
                <p className="courses-grid_empty-title">No hay cursos con estos filtros</p>
                <p>Prueba otra categoría o nivel para ver más resultados.</p>
              </div>
            ) : (
              filteredCourses.map((course) => (
                <article key={course.course_id} className="course-card">
                  <div className="course-card_media">
                    <img className="course-card_image" src={course.image} alt={`Portada de curso de ${course.category}`}/>
                  </div>
                  <div className="course-card_body">
                    <h2 className="course-card_title">{course.title}</h2>
                    <div className="course-card_meta">
                      <span className="badge badge--category">{course.category}</span>
                      <span className={`badge badge--level ${levelBadgeClass(course.level)}`}>
                        {course.level}
                      </span>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <aside className="filter-panel" aria-label="Filtros de búsqueda">
          <h2 className="filter-panel_title">Filtrar por</h2>

          <div className="filter-group">
            <span className="filter-group_label">Categorías</span>
            <div className="filter-group_buttons">
              {CATEGORIES.map(({value, label}) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setCategoryFilter(value)}
                  className={`filter-btn${categoryFilter===value ? ' filter-btn--active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-group_label">Nivel</span>
            <div className="filter-group_buttons">
              {LEVELS.map(({value, label}) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setLevelFilter(value)}
                  className={`filter-btn${levelFilter===value ? ' filter-btn--active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}