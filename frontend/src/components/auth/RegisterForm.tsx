import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import FormField from './FormField'
import SocialLogin from './SocialLogin'
import type { AuthFormActions, RegisterFormData } from '../../types/auth'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type RegisterFieldErrors = Partial<Record<keyof RegisterFormData | 'terms', string>>

export default function RegisterForm({ onSwitch, onGoogleLogin, onGithubLogin, onLinkedInLogin }: AuthFormActions) {
  const [values, setValues] = useState<RegisterFormData>({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState<RegisterFieldErrors>({})
  const [accepted, setAccepted] = useState(false)
  const [notice, setNotice] = useState('')
  const update = (key: keyof RegisterFormData) => (event: ChangeEvent<HTMLInputElement>) => setValues(current => ({ ...current, [key]: event.target.value }))

  function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: RegisterFieldErrors = {}
    if (!values.name.trim()) next.name = 'Enter your full name.'
    if (!values.email.trim()) next.email = 'Enter your email address.'
    else if (!emailPattern.test(values.email)) next.email = 'Enter a valid email address.'
    if (!values.password) next.password = 'Create a password.'
    else if (values.password.length < 8) next.password = 'Use at least 8 characters.'
    if (!values.confirmPassword) next.confirmPassword = 'Confirm your password.'
    else if (values.confirmPassword !== values.password) next.confirmPassword = 'Passwords do not match.'
    if (!accepted) next.terms = 'Please accept the terms to continue.'
    setErrors(next)
    if (!Object.keys(next).length) {
      // TODO: connect to POST /api/auth/register/ and handle the returned account.
      setNotice('Your account details are ready. Account services are not connected yet.')
    }
  }

  return <section className="form-content register-content" aria-labelledby="register-title">
    <p className="eyebrow">JOIN THE CONVERSATION</p>
    <h1 id="register-title">Create an account</h1>
    <p className="form-subtitle">It’s easy and free.</p>
    <form className="auth-form" onSubmit={handleRegister} noValidate>
      <FormField id="register-name" label="DISPLAY NAME" value={values.name} onChange={update('name')} placeholder="How should we call you?" autoComplete="name" error={errors.name} />
      <FormField id="register-email" label="EMAIL" type="email" value={values.email} onChange={update('email')} placeholder="name@example.com" autoComplete="email" error={errors.email} />
      <div className="register-passwords">
        <FormField id="register-password" label="PASSWORD" type="password" value={values.password} onChange={update('password')} placeholder="8+ characters" autoComplete="new-password" error={errors.password} minLength={8} />
        <FormField id="register-confirm" label="CONFIRM PASSWORD" type="password" value={values.confirmPassword} onChange={update('confirmPassword')} placeholder="Repeat password" autoComplete="new-password" error={errors.confirmPassword} />
      </div>
      <div className="terms-block">
        <label className="check-label"><input type="checkbox" checked={accepted} onChange={(event: ChangeEvent<HTMLInputElement>) => setAccepted(event.target.checked)} /><span className="custom-check" aria-hidden="true" />I agree to the <a href="#terms" className="text-link">Terms</a> and <a href="#privacy" className="text-link">Privacy Policy</a></label>
        {errors.terms && <p className="field-error" role="alert">{errors.terms}</p>}
      </div>
      <button type="submit" className="primary-button">Continue <ArrowRight size={17} /></button>
      {notice && <p className="form-notice" role="status">{notice}</p>}
    </form>
    <div className="divider"><span />or sign up with<span /></div>
    <SocialLogin onGoogle={onGoogleLogin} onGithub={onGithubLogin} onLinkedIn={onLinkedInLogin} />
    <p className="switch-copy">Already have an account? <button type="button" className="text-link" onClick={onSwitch}>Log In <ArrowRight size={14} /></button></p>
  </section>
}
