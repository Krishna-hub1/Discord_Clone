export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData extends LoginFormData {
  name: string
  confirmPassword: string
}

export interface AuthFormActions {
  onSwitch: () => void
  onGoogleLogin: () => void
  onGithubLogin: () => void
  onLinkedInLogin: () => void
}
