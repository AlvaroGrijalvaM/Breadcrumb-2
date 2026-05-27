import {Link} from 'react-router-dom';

export default function Footer(){
  return(
    <footer className="site-footer" aria-label="Pie de página">
      <div className="site-footer_inner">
        <div className="site-footer_col site-footer_col--left">
          <p className="site-footer_title">Contacto</p>
          <ul className="site-footer_list" aria-label="Información de contacto">
            <li><a className="site-footer_link" href="mailto:soporte@plataformaeducativa.com">soporte@plataformaeducativa.com</a></li>
            <li><a className="site-footer_link" href="tel:+525512345678">+52 123 456 7890</a></li>
            <li><span className="site-footer_text">Av. Ejemplo, San Luis Río Colorado, Sonora</span></li>
          </ul>
        </div>

        <div className="site-footer_col site-footer_col--center">
          <p className="site-footer_title">Enlaces</p>
          <ul className="site-footer_list" aria-label="Enlaces principales">
            <li><Link className="site-footer_link" to="/">Inicio</Link></li>
            <li><Link className="site-footer_link" to="/cursos-inscritos">Cursos inscritos</Link></li>
            <li><Link className="site-footer_link" to="/login">Iniciar sesion</Link></li>
            <li><Link className="site-footer_link" to="/registro">Registrarse</Link></li>
          </ul>
        </div>

        <div className="site-footer_col site-footer_col--right">
          <p className="site-footer_title">Mas informacion</p>
          <ul className="site-footer_list" aria-label="Enlaces legales">
            <li><Link className="site-footer_link" to="/aviso-privacidad">Aviso de privacidad</Link></li>
            <li><Link className="site-footer_link" to="/faq">FAQ</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}