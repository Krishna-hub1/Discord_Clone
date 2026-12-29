import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import AuthPanel from '../components/auth/AuthPanel'
import BrandMark from '../components/auth/BrandMark'
import LoginForm from '../components/auth/LoginForm'
import RegisterForm from '../components/auth/RegisterForm'

type AuthMode = 'login' | 'register'

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login')
  const switching = mode === 'register'

  // TODO: connect social handlers to the Django OAuth flow when the API is available.
  const handleGoogleLogin = () => console.info('Google sign-in is not connected yet.')
  const handleGithubLogin = () => console.info('GitHub sign-in is not connected yet.')
  const handleLinkedInLogin = () => console.info('LinkedIn sign-in is not connected yet.')

  return <main className={`auth-page ${switching ? 'is-register' : ''}`}>
    <div className="ambient ambient-left" aria-hidden="true" />
    <div className="ambient ambient-right" aria-hidden="true" />
    <header className="mobile-header">
      <BrandMark />
      <span>YOUR PLACE TO TALK</span>
      </header>
    <div className="auth-shell">
      <div className="form-side">
        <div className="mobile-promo" key={mode}>
          <span>01 <i /> 02</span>
          <p>{switching ? 'Welcome back to your community.' : 'Hang out with your favorite people.'}</p>
        </div>
        <div className="form-slider">
          <div className="form-slot login-slot">
            <LoginForm onSwitch={() => setMode('register')} onGoogleLogin={handleGoogleLogin} onGithubLogin={handleGithubLogin} onLinkedInLogin={handleLinkedInLogin} /></div>
          <div className="form-slot register-slot">
            <RegisterForm onSwitch={() => setMode('login')} onGoogleLogin={handleGoogleLogin} onGithubLogin={handleGithubLogin} onLinkedInLogin={handleLinkedInLogin} /></div>
        </div>
        <footer className="page-footer"><span>© 2026 Discord Clone</span><span>Imagine a place <ArrowUpRight size={13} /></span></footer>
      </div>
      <div className="panel-track"><AuthPanel mode={mode} onSwitch={() => setMode(current => current === 'login' ? 'register' : 'login')} /></div>
    </div>
  </main>
}
