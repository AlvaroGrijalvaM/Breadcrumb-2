import {Link} from 'react-router-dom';

import {useAuth} from '../components/AuthContext';

export default function MyCourses(){
  const {isGuest, isAdmin, isRegular, user}=useAuth();

  return(
    <div className="courses-page">
      <header className="page-header">
        <h1 className="page-header_title">Mis cursos</h1>
        <p className="page-header_subtitle">Aquí se mostrarán los cursos en los que estás inscrito y tu progreso en ellos.</p>
      </header>
      
      {isGuest && (
        <div className="page-notice page-notice--guest">
          <p>Debes iniciar sesión para ver los cursos a los que estas inscritos.</p>
          <Link to="/login" className="page-notice_link">Iniciar sesión</Link>
        </div>
      )}

      {isRegular && (
        <p className="page-notice page-notice--regular">
          Bienvenido, {user.firstName} {user.lastName}. No te has inscrito a algun curso.
        </p>
      )}

      {isAdmin && (
        <p className="page-notice page-notice--admin">
          Bienvenido, administrador {user.firstName} {user.lastName}. Aquí podrás revisar el progreso de todos los usuarios.
        </p>
      )}
    </div>
  );
}