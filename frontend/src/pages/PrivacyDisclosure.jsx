export default function PrivacyDisclosure(){
  return(
    <div className="courses-page privacy-page">
      <header className="page-header">
        <h1 className="page-header_title">Aviso de privacidad</h1>
        <p className="page-header_subtitle">
          En esta plataforma educativa recopilamos datos únicamente para que puedas acceder y completar tus cursos.
        </p>
      </header>

      <section className="privacy-card" aria-label="Aviso de privacidad">
        <h2 className="privacy-card_title">Resumen</h2>
        <p>
          Esta es una plataforma gratuita de cursos en línea. Cuando te registras o usas la plataforma, recopilamos
          únicamente la información necesaria para crear tu cuenta, permitirte inscribirte y seguir tu progreso.
        </p>

        <h2 className="privacy-card_title">Datos que recopilamos</h2>
        <p>
          Normalmente recopilamos datos de identificación y cuenta (por ejemplo, nombre y correo electrónico) y
          cualquier información que introduzcas al registrar tu usuario. También podemos usar información relacionada
          con tu actividad en los cursos para mostrar tu avance.
        </p>

        <h2 className="privacy-card_title">Uso de la información</h2>
        <p>
          Usamos tus datos para que puedas acceder a los cursos, inscribirte, visualizar contenidos y completar las
          actividades correspondientes, además de mejorar la experiencia de la plataforma.
        </p>

        <h2 className="privacy-card_title">No compartimos ni vendemos tus datos</h2>
        <p>
          No vendemos tu información y no la compartimos con terceros para fines comerciales. Solo utilizamos los
          datos para operar la plataforma y brindarte acceso a los cursos.
        </p>

        <h2 className="privacy-card_title">Contacto</h2>
        <p>
          Si tienes preguntas sobre este aviso de privacidad, puedes escribirnos a
          <strong> soporte@plataformaeducativa.com</strong>.
        </p>
      </section>
    </div>
  );
}

