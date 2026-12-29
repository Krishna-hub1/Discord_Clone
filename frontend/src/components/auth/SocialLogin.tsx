import { Github, Linkedin } from 'lucide-react'

interface SocialLoginProps {
  onGoogle: () => void
  onGithub: () => void
  onLinkedIn: () => void
}

function GoogleIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="google-icon"><path fill="#4285F4" d="M21.6 12.23c0-.7-.06-1.37-.18-2.02H12v3.82h5.38a4.6 4.6 0 0 1-2 3.02v2.48h3.24c1.9-1.75 2.98-4.33 2.98-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.47l-3.24-2.48c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.58-4.12H3.08v2.56A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.42 13.89a6.01 6.01 0 0 1 0-3.78V7.55H3.08a10 10 0 0 0 0 8.9l3.34-2.56Z"/><path fill="#EA4335" d="M12 5.99c1.47 0 2.78.5 3.82 1.52l2.87-2.87C16.96 2.99 14.7 2 12 2a10 10 0 0 0-8.92 5.55l3.34 2.56C7.2 7.75 9.4 5.99 12 5.99Z"/></svg>
}

export default function SocialLogin({ onGoogle, onGithub, onLinkedIn }: SocialLoginProps) {
  return <div className="social-row" aria-label="Continue with a social account">
    <button className="social-button" type="button" onClick={onGoogle}><GoogleIcon /><span>Google</span></button>
    <button className="social-button" type="button" onClick={onGithub}><Github size={18} /><span>GitHub</span></button>
    <button className="social-button" type="button" onClick={onLinkedIn}><Linkedin size={18} /><span>LinkedIn</span></button>
  </div>
}
