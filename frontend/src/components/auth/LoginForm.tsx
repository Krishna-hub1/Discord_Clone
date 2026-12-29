import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import FormField from './FormField'
import SocialLogin from './SocialLogin'
import type { AuthFormActions, LoginFormData } from '../../types/auth'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LoginFieldErrors = Partial<Record<keyof LoginFormData, string>>

export default function LoginForm({ onSwitch, onGoogleLogin, onGithubLogin, onLinkedInLogin }: AuthFormActions) {
  const [values, setValues] = useState<LoginFormData>({ email: '', password: '' })
  const [errors, setErrors] = useState<LoginFieldErrors>({})
  const [remember, setRemember] = useState(true)
  const [notice, setNotice] = useState('')
  const update = (key: keyof LoginFormData) => (event: ChangeEvent<HTMLInputElement>) => setValues(current => ({ ...current, [key]: event.target.value }))

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: LoginFieldErrors = {}
    if (!values.email.trim()) next.email = 'Enter your email address.'
    else if (!emailPattern.test(values.email)) next.email = 'Enter a valid email address.'
    if (!values.password) next.password = 'Enter your password.'
    else if (values.password.length < 8) next.password = 'Password must be at least 8 characters.'
    setErrors(next)
    if (!Object.keys(next).length) {
      // TODO: connect to POST /api/auth/login/ and handle the returned session.
      setNotice('You’re ready to sign in. Account services are not connected yet.')
    }
  }

  return <section className="form-content" aria-labelledby="login-title">
    <p className="eyebrow">WELCOME BACK</p>
    <h1 id="login-title">Welcome back!</h1>
    <p className="form-subtitle">We’re so excited to see you again!</p>
    <form className="auth-form" onSubmit={handleLogin} noValidate>
      <FormField id="login-email" label="EMAIL OR PHONE NUMBER" type="email" value={values.email} onChange={update('email')} placeholder="name@example.com" autoComplete="email" error={errors.email} />
      <FormField id="login-password" label="PASSWORD" type="password" value={values.password} onChange={update('password')} placeholder="Enter your password" autoComplete="current-password" error={errors.password} />
      <div className="form-options">
        <label className="check-label"><input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} /><span className="custom-check" aria-hidden="true" />Remember me</label>
        <button type="button" className="text-link" onClick={() => setNotice('Password reset will be available when account services are connected.')}>Forgot your password?</button>
      </div>
      <button type="submit" className="primary-button">Log In <ArrowRight size={17} /></button>
      {notice && <p className="form-notice" role="status">{notice}</p>}
    </form>
    <div className="divider"><span />or continue with<span /></div>
    <SocialLogin onGoogle={onGoogleLogin} onGithub={onGithubLogin} onLinkedIn={onLinkedInLogin} />
    <p className="switch-copy">Need an account? <button type="button" className="text-link" onClick={onSwitch}>Register <ArrowRight size={14} /></button></p>
  </section>
}
