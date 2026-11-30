// Usuario autenticado
export interface User {
  id: number
  usuario: string
  rol: 'Administrador' | 'Invitado' | 'Colaborador'
}
// Roles permitidos en el sistema

// Respuesta del login JWT
export type LoginResponse = {
  success: true
  message: string
  token: string
  user: User
} | {
  success: false
  message: string
}
// Estado del login y Token JWT firmado
// Datos del usuario
