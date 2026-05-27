import {useId, useState} from 'react';

import {faqs} from '../database/faqData';

export default function FAQ(){
  const [openIndex, setOpenIndex]=useState(null);
  const baseId=useId();

  return(
    <div className="courses-page faq-page">
      <header className="page-header">
        <h1 className="page-header_title">Preguntas frecuentes (FAQ)</h1>
        <p className="page-header_subtitle">
          Respuestas claras sobre acceso a cursos y el uso de tus datos.
        </p>
      </header>

      <section className="faq-accordion" aria-label="Listado de preguntas frecuentes">
        {faqs.map((item, index) => {
          const isOpen=openIndex===index;
          const buttonId=`${baseId}-faq-q-${index}`;
          const panelId=`${baseId}-faq-a-${index}`;

          return(
            <div key={item.question} className="faq-item">
              <h2 className="faq-questionWrap">
                <button type="button" id={buttonId} className="faq-question" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex((current) => (current===index ? null : index))}>
                  <span className="faq-question_text">{item.question}</span>
                  <span className="faq-question_icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h2>

              <div id={panelId} className="faq-answer" role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                <p className="faq-answer_text">{item.answer}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}