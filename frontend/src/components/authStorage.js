import {users as seedUsers} from '../database/usersData';

const REGISTERED_KEY='platform_registered_users';
const SESSION_KEY='platform_session';

export function normalizeRole(roleOrType){
  const value=String(roleOrType ?? '').toLowerCase()
  return value==='admin' ? 'admin' : 'regular'
}

export function getUserStatus(session){
  if (!session) return 'guest'
  return normalizeRole(session.role)
}

export function getRegisteredUsers(){
  try{
    const stored=localStorage.getItem(REGISTERED_KEY)
    return stored ? JSON.parse(stored) : []
  }catch{
    return []
  }
}

export function getAllUsers(){
  return [...seedUsers, ...getRegisteredUsers()]
}

export function findUserByEmail(email){
  const normalized=email.trim().toLowerCase()
  return getAllUsers().find((user) => user.email.toLowerCase()===normalized)
}

export function saveRegisteredUser(user){
  const registered=getRegisteredUsers()
  registered.push(user)
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(registered))
}

export function registerUser({firstName, lastName, email, password}){
  if (findUserByEmail(email)){
    throw new Error('Este correo electrónico ya está registrado')
  }

  const allUsers=getAllUsers()
  const nextId=allUsers.reduce((max, user) => Math.max(max, user.user_id), 0)+1
  const trimmedFirst=firstName.trim()
  const trimmedLast=lastName.trim()

  const user={
    user_id: nextId,
    firstName: trimmedFirst,
    lastName: trimmedLast,
    name: `${trimmedFirst} ${trimmedLast}`,
    email: email.trim().toLowerCase(),
    password,
    role: 'regular',
  }

  saveRegisteredUser(user)
  return user
}

export function loginUser(email, password){
  const user=findUserByEmail(email)
  if (!user || user.password!==password){
    throw new Error('Correo o contraseña incorrectos')
  }
  return user
}

export function setSession(user){
  const sessionUser={
    user_id: user.user_id,
    firstName: user.firstName,
    lastName: user.lastName,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    role: normalizeRole(user.role ?? user.type),
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
  return sessionUser
}

export function getSession(){
  try{
    const stored=localStorage.getItem(SESSION_KEY)
    return stored ? JSON.parse(stored) : null
  }catch{
    return null
  }
}

export function clearSession(){
  localStorage.removeItem(SESSION_KEY)
}
