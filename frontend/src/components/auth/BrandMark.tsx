import { MessageCircle } from 'lucide-react'

interface BrandMarkProps {
  light?: boolean
}

export default function BrandMark({ light = false }: BrandMarkProps) {
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#" aria-label="Discord home">
      <span className="brand-icon"><MessageCircle size={21} strokeWidth={2.4} /></span>
      <span>Discord</span>
    </a>
  )
}
