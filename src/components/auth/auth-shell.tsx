import type { ReactNode } from 'react'
import { BarChart3, Github, ShieldCheck, Smartphone } from 'lucide-react'
import { FinSightLogo } from '@/components/shared'

const HIGHLIGHTS = [
  { icon: BarChart3, text: 'Spending by category, payment method and month' },
  { icon: ShieldCheck, text: 'A financial health score with tips to improve it' },
  { icon: Smartphone, text: 'Bank SMS parsing on Android to log spends for you' },
]

interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
}

/** Two-column frame for the sign-in and sign-up pages: product pitch left, form right. */
export const AuthShell = ({ title, subtitle, children }: AuthShellProps) => (
  <div className="flex min-h-screen">
    <aside className="relative hidden w-[44%] flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-10 lg:flex">
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary opacity-20 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-accent opacity-10 blur-3xl" />

      <div className="relative flex items-center gap-3">
        <FinSightLogo className="h-10 w-10" />
        <div>
          <p className="text-lg font-bold text-foreground">FinSight</p>
          <p className="text-xs text-muted-foreground">Personal finance, explained</p>
        </div>
      </div>

      <div className="relative space-y-6">
        <h2 className="text-gradient text-3xl leading-tight font-bold">
          See where your money goes, without the spreadsheet.
        </h2>
        <ul className="space-y-3">
          {HIGHLIGHTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="https://github.com/arul17gupta/FinSight"
        target="_blank"
        rel="noreferrer"
        className="relative flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
      >
        <Github className="h-3.5 w-3.5" /> Spring Boot · React · PostgreSQL · Kotlin. View the
        source
      </a>
    </aside>

    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center gap-2 lg:hidden">
          <FinSightLogo className="h-8 w-8" />
          <span className="text-lg font-bold text-foreground">FinSight</span>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  </div>
)
