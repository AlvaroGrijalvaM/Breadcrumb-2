import {useState} from 'react';
import {Link, Navigate, useNavigate} from 'react-router-dom';

import {useAuth} from '../components/AuthContext';
import {findUserByEmail} from '../components/authStorage';
import {validateEmail, validateName, validatePassword} from '../components/authValidation';

export default function Registro(){
  const navigate=useNavigate();
  const {register, isGuest}=useAuth();
  const [firstName, setFirstName]=useState('');
  const [lastName, setLastName]=useState('');
  const [email, setEmail]=useState('');
  const [password, setPassword]=useState('');
  const [errors, setErrors]=useState({});
  const [formError, setFormError]=useState('');

  if (!isGuest){
    return <Navigate to="/" replace/>
  }

  function validateForm(){
    const nextErrors={
      firstName: validateName(firstName, 'El nombre'),
      lastName: validateName(lastName, 'El apellido'),
      email: validateEmail(email),
      password: validatePassword(password, 8),
    }

    if (!nextErrors.email && findUserByEmail(email)){
      nextErrors.email='Este correo electrónico ya está registrado'
    }

    setErrors(nextErrors)
    return Object.values(nextErrors).every((message) => !message)
  }

  function handleSubmit(event){
    event.preventDefault();
    setFormError('');

    if (!validateForm()) return;

    try{
      register({firstName, lastName, email, password});
      navigate('/');
    }catch(error){
      setFormError(error.message);
    }
  }

  return(
    <div className="courses-page">
      <header className="page-header">
        <h1 className="page-header_title">Registro</h1>
        <p className="page-header_subtitle">Crea una cuenta para acceder a los cursos de la plataforma.</p>
      </header>
      
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <p className="auth-form_error" role="alert">
            {formError}
          </p>
        )}

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="register-first-name">Nombre</label>
          <input
            id="register-first-name"
            type="text"
            className={`auth-field_input${errors.firstName ? ' auth-field_input--error' : ''}`}
            placeholder="Ingresa tu nombre"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            autoComplete="given-name"
          />
          {errors.firstName && (<span className="auth-field_error">{errors.firstName}</span>)}
        </div>

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="register-last-name">Apellido(s)</label>
          <input
            id="register-last-name"
            type="text"
            className={`auth-field_input${errors.lastName ? ' auth-field_input--error' : ''}`}
            placeholder="Ingresa tu apellido"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            autoComplete="family-name"
          />
          {errors.lastName && (<span className="auth-field_error">{errors.lastName}</span>)}
        </div>

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="register-email">Correo electrónico</label>
          <input
            id="register-email"
            type="email"
            className={`auth-field_input${errors.email ? ' auth-field_input--error' : ''}`}
            placeholder="Ingresa tu correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
          {errors.email && (<span className="auth-field_error">{errors.email}</span>)}
        </div>

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            type="password"
            className={`auth-field_input${errors.password ? ' auth-field_input--error' : ''}`}
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
          />
          {errors.password && (
            <span className="auth-field_error">{errors.password}</span>
          )}
        </div>

        <button type="submit" className="auth-form_submit auth-form_submit--register">Registrarse</button>

        <p className="auth-form_footer">¿Ya estas registrado? <Link to="/login">Inicia sesion aqui</Link></p>
      </form>
    </div>
  );
}