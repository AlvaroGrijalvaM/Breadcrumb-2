export function validateEmail(email){
  const value=email.trim()
  if (!value) return 'El correo electrónico es obligatorio'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){
    return 'Ingresa un correo electrónico válido'
  }
  return ''
}

export function validatePassword(password, minLength=8){
  if (!password) return 'La contraseña es obligatoria'
  if (password.length < minLength){
    return `La contraseña debe tener al menos ${minLength} caracteres`
  }
  return ''
}

export function validateName(value, fieldLabel){
  if (!value.trim()) return `${fieldLabel} es obligatorio`
  return ''
}