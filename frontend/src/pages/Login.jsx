import {useState} from 'react';
import {Link, Navigate, useNavigate} from 'react-router-dom';

import {useAuth} from '../components/AuthContext';
import {validateEmail, validatePassword} from '../components/authValidation';

export default function Login(){
  const navigate=useNavigate();
  const {login, isGuest}=useAuth();
  const [email, setEmail]=useState('');
  const [password, setPassword]=useState('');
  const [showPassword, setShowPassword]=useState(false);
  const [errors, setErrors]=useState({});
  const [formError, setFormError]=useState('');

  if (!isGuest){
    return <Navigate to="/" replace/>
  }

  function validateForm(){
    const nextErrors={email: validateEmail(email), password: validatePassword(password)};
    setErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  }

  function handleSubmit(event){
    event.preventDefault();
    setFormError('');

    if (!validateForm()) return;

    try{
      login(email, password);
      navigate('/');
    }catch(error){
      setFormError(error.message);
    }
  }

  return(
    <div className="courses-page">
      <header className="page-header">
        <h1 className="page-header_title">Iniciar sesión</h1>
        <p className="page-header_subtitle">Ingresa tus datos de usuario para iniciar o continuar cursos.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <p className="auth-form_error" role="alert">{formError}</p>
        )}

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="login-email">Correo electrónico</label>
          <input
            id="login-email"
            type="email"
            className={`auth-field_input${errors.email ? ' auth-field_input--error' : ''}`}
            placeholder="Ingresa tu correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
          {errors.email && (
            <span className="auth-field_error">{errors.email}</span>
          )}
        </div>

        <div className="auth-field">
          <label className="auth-field_label" htmlFor="login-password">Contraseña</label>
          <div className="auth-field_password">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              className={`auth-field_input${errors.password ? ' auth-field_input--error' : ''}`}
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
            <button type="button" className="auth-field_toggle" onClick={() => setShowPassword((visible) => !visible)} aria-pressed={showPassword}>
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          {errors.password && (<span className="auth-field_error">{errors.password}</span>)}
        </div>

        <button type="submit" className="auth-form_submit">Iniciar sesión</button>

        <p className="auth-form_footer">¿No estas registrado? <Link to="/registro">Registatre aqui</Link></p>
      </form>
    </div>
  );
}