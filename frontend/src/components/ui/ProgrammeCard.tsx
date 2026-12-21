import {
  Flower2,
  Heart,
  BookOpen,
  Users,
  Leaf,
  Stethoscope,
  Building2,
  Sun,
  Handshake,
  Baby,
  Shield,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  lotus: Flower2,
  heart: Heart,
  book: BookOpen,
  users: Users,
  leaf: Leaf,
  stethoscope: Stethoscope,
  building: Building2,
  sun: Sun,
  handshake: Handshake,
  baby: Baby,
  shield: Shield,
}

interface ProgrammeCardProps {
  title: string
  description: string
  icon: string
}

export default function ProgrammeCard({ title, description, icon }: ProgrammeCardProps) {
  const Icon = iconMap[icon] ?? Leaf

  return (
    <div className="group rounded-2xl border border-sage-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sage-200 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-sage-600 transition-colors group-hover:bg-sage-700 group-hover:text-cream-50">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-serif text-xl font-semibold text-sage-900">{title}</h3>
      <p className="text-sm leading-relaxed text-sage-600">{description}</p>
    </div>
  )
}
