import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import BrandMark from './BrandMark'

interface AuthPanelProps {
  mode: 'login' | 'register'
  onSwitch: () => void
}

export default function AuthPanel({ mode, onSwitch }: AuthPanelProps) {
  const login = mode === 'login'
  return <aside className="promo-panel" aria-label="About Discord">
    <div className="promo-top">
      <BrandMark light />
      <span className="panel-index">01 
        <i /> 02</span>
        </div>
    <div className="promo-art" aria-hidden="true">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbit-core">
        <Sparkles size={31} strokeWidth={1.5} />
        </div>
      <span className="orbit-dot dot-one" />
      <span className="orbit-dot dot-two" />
      <span className="orbit-dot dot-three" />
      <div className="art-caption">
        <span className="live-dot" />YOUR SERVER IS WAITING</div>
    </div>
    <div className="promo-copy" key={mode}>
      <p className="promo-kicker">YOUR PLACE TO TALK</p>
      <h2>{login ? 'Hang out' : 'Welcome'}<br /><em>{login ? 'with your crew.' : 'back, friend.'}</em></h2>
      <p className="promo-description">
        {login ? 'Create a space for your friends, your games, and all the things you love.' : 'Your friends are just a sign in away. Jump back into the conversation.'}
        </p>
      <button type="button" className="panel-button" onClick={onSwitch}>{login ? 'Create an account' : 'Log In'} <ArrowRight size={16} /></button>
    </div>
    <div className="promo-footer"><span>IMAGINE A PLACE</span><ArrowUpRight size={16} /></div>
  </aside>
}
