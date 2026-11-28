import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  Eye,
  EyeOff,
  Gift,
  Loader2,
  Lock,
  Mail,
  MapPin,
  X,
} from 'lucide-react'
import SelectList from '../components/SelectList'
import StepTransition, { StaggerReveal } from '../components/StepTransition'
import type { CurrencyCode } from '../config/rates'
import { CURRENCIES, CURRENCY_SYMBOLS, DESTINATIONS } from '../mock/lists'
import { useAppStore } from '../store/useAppStore'

const LOGIN_TITLE = 'Solaroam'
const LOGIN_SUBTITLE = 'Welcome back. Continue your journey.'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.'
  return null
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z"
      />
      <path
        fill="#FF3D00"
        d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691Z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44Z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917Z"
      />
    </svg>
  )
}

function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M16.365 12.617c-.027-2.51 2.05-3.72 2.143-3.78-1.166-1.706-2.98-1.94-3.627-1.966-1.545-.157-3.014.91-3.796.91-.782 0-1.992-.888-3.274-.864-1.684.025-3.237.98-4.104 2.49-1.75 3.034-.447 7.53 1.257 9.994.833 1.205 1.825 2.558 3.13 2.51 1.257-.05 1.733-.813 3.253-.813 1.52 0 1.948.813 3.274.788 1.353-.025 2.21-1.23 3.037-2.44.957-1.397 1.35-2.75 1.373-2.82-.03-.014-2.633-1.01-2.66-3.997ZM14.1 4.9c.69-.836 1.156-2 1.03-3.16-1.003.04-2.217.667-2.935 1.502-.64.74-1.2 1.93-1.05 3.06 1.12.087 2.265-.568 2.955-1.402Z" />
    </svg>
  )
}

function LoginScreen({
  onSetup,
  onLogin,
}: {
  onSetup: () => void
  onLogin: () => void
}) {
  const [email, setEmail] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const error = validateEmail(email)
    setEmailError(error)
    if (error) {
      emailRef.current?.focus()
      return
    }
    // GEÇİCİ DEMO GİRİŞİ: e-posta biçimi geçerliyse her şifre kabul edilir.
    // Yayından önce gerçek kimlik doğrulama ile değiştirilmelidir.
    // Şifre saklanmaz ve loglanmaz; yalnızca alan içinde tutulur.
    onLogin()
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-950">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/istanbul-tram.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover object-center blur-[8px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-slate-950/86" />
      </div>

      <div
        tabIndex={0}
        className="relative h-full overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        <StaggerReveal
          className="mx-auto flex min-h-full w-full max-w-[26rem] flex-col px-7 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] min-[500px]:pt-[calc(3.5rem+env(safe-area-inset-top))]"
          startDelay={0}
          reveal={false}
        >
          <div className="my-auto flex w-full flex-col">
            <div className="text-center">
              <h1 className="brand-wordmark brand-wordmark--soft pl-[0.04em] text-[clamp(2.6rem,12vw,3.4rem)] text-white [text-shadow:0_8px_26px_rgba(3,10,22,0.5)]">
                {LOGIN_TITLE}
              </h1>

              <p className="mx-auto mt-5 max-w-[19rem] text-[15px] leading-relaxed font-normal tracking-[0.01em] text-slate-200/85 [text-shadow:0_2px_14px_rgba(3,10,22,0.5)]">
                {LOGIN_SUBTITLE}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-9 flex w-full flex-col">
              <div data-reveal>
                <div className="login-field">
                  <Mail
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="relative z-[3] shrink-0 text-white/60"
                  />
                  <input
                    ref={emailRef}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (emailError) setEmailError(validateEmail(event.target.value))
                    }}
                    onBlur={() => setEmailError(validateEmail(email))}
                    aria-label="Email"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'login-email-error' : undefined}
                    placeholder="Email"
                  />
                </div>
                {emailError && (
                  <p
                    id="login-email-error"
                    role="alert"
                    className="mt-1.5 pl-1 text-[12px] font-medium text-rose-300"
                  >
                    {emailError}
                  </p>
                )}
              </div>

              <div data-reveal className="mt-3">
                <div className="login-field">
                  <Lock
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="relative z-[3] shrink-0 text-white/60"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-label="Password"
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="relative z-[3] -mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
                  >
                    {showPassword ? (
                      <EyeOff size={18} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={18} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="mt-3 self-end rounded-full px-1 py-1 text-[13px] font-medium text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
              >
                Forgot password
              </button>

              <button
                type="submit"
                className="glass-btn login-primary mt-5 inline-flex h-14 w-full items-center justify-center text-[15px] font-semibold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/85"
              >
                <span className="relative z-[3]">Sign In</span>
              </button>
            </form>

            <div data-reveal className="mt-6 flex w-full items-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
              <span className="text-[12px] font-medium tracking-[0.08em] text-white/60">or</span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
            </div>

            <div className="mt-5 flex w-full flex-col gap-3">
              <button
                type="button"
                onClick={onLogin}
                className="glass-btn login-social inline-flex h-14 w-full items-center justify-center gap-2.5 text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/85"
              >
                <GoogleMark className="h-[18px] w-[18px] shrink-0" />
                <span className="relative z-[3]">Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={onLogin}
                className="glass-btn login-social inline-flex h-14 w-full items-center justify-center gap-2.5 text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/85"
              >
                <AppleMark className="h-[19px] w-[19px] shrink-0" />
                <span className="relative z-[3]">Continue with Apple</span>
              </button>
            </div>
          </div>

          <p className="mt-8 shrink-0 text-center text-[13.5px] font-medium text-white/65">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onSetup}
              className="rounded-md px-0.5 py-0.5 text-[13.5px] font-bold text-white transition-colors duration-200 hover:text-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
            >
              Sign up
            </button>
          </p>
        </StaggerReveal>
      </div>
    </div>
  )
}

function PhantomMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className ?? 'h-8 w-8'}
      fill="#AB9FF2"
    >
      <path d="M9 402.31C9 458.15 37.71 471 67.57 471c63.17 0 110.64-57.44 138.97-102.83-3.44 10.04-5.36 20.08-5.36 29.72 0 26.51 14.55 45.4 43.26 45.4 39.43 0 81.54-36.16 103.37-75.12a60 60 0 0 0-2.3 15.67c0 18.47 9.95 30.12 30.24 30.12 63.93 0 128.25-118.5 128.25-222.13C504 111.1 464.95 40 366.95 40 194.67 40 9 260.12 9 402.31M307.6 183c0-20.09 10.73-34.15 26.42-34.15 15.32 0 26.04 14.06 26.04 34.15s-10.72 34.54-26.04 34.54c-15.7 0-26.41-14.46-26.41-34.54m81.93 0c0-20.09 10.72-34.15 26.42-34.15 15.31 0 26.03 14.06 26.03 34.15s-10.72 34.54-26.03 34.54c-15.7 0-26.42-14.46-26.42-34.54" />
    </svg>
  )
}

function Sparkle({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M12 0 14.2 9.8 24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2Z"
        fill={`url(#${id})`}
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="0.6"
        strokeLinejoin="round"
        className="drop-shadow-[0_0_4px_rgba(255,255,255,0.35)]"
      />
    </svg>
  )
}

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [connecting, setConnecting] = useState(false)
  const [successPhase, setSuccessPhase] = useState<'in' | 'out' | null>(null)
  const [language, setLanguageChoice] = useState('')
  const [currencyChoice, setCurrencyChoice] = useState('')
  const timers = useRef<number[]>([])

  const connectWallet = useAppStore((s) => s.connectWallet)
  const disconnectWallet = useAppStore((s) => s.disconnectWallet)
  const walletConnected = useAppStore((s) => s.user.walletConnected)
  const walletAddress = useAppStore((s) => s.user.walletAddress)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const completeOnboarding = useAppStore((s) => s.completeOnboarding)

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id))
    },
    [],
  )

  const schedule = (fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay)
    timers.current.push(id)
  }

  const goForward = (next: number) => {
    setDirection('forward')
    setStep(next)
  }

  const goBack = () => {
    if (connecting || successPhase) return
    setDirection('back')
    setStep(Math.max(1, step - 1))
  }

  const handleSkip = () => {
    if (connecting || successPhase) return
    goForward(3)
  }

  const handleConnect = () => {
    if (connecting || walletConnected) return
    setConnecting(true)
    // DEMO: gerçek Phantom bağlantısı yerine başarılı bağlantı simüle edilir.
    schedule(() => {
      connectWallet()
      setConnecting(false)
      setSuccessPhase('in')
      schedule(() => setSuccessPhase('out'), 900)
      schedule(() => {
        setSuccessPhase(null)
        goForward(3)
      }, 1500)
    }, 900)
  }

  const handleDisconnect = () => {
    disconnectWallet()
    setSuccessPhase(null)
  }

  const confirmLanguage = () => {
    if (!language) return
    setLanguage(language)
    goForward(4)
  }

  const finish = () => {
    if (!currencyChoice) return
    setCurrency(currencyChoice as CurrencyCode)
    completeOnboarding()
    navigate('/')
  }

  if (step === 1) {
    return <LoginScreen onSetup={() => goForward(2)} onLogin={() => goForward(2)} />
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/istanbul-tram.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover object-center blur-[8px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-slate-950/86" />
      </div>

      <div className="edge-pad relative flex h-full min-w-0 flex-col overflow-x-hidden pb-8 pt-[calc(var(--safe-top)+0.5rem)] min-[500px]:pt-[calc(var(--safe-top)+2rem)]">
        <StepTransition step={step} direction={direction} reveal={false}>
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="relative flex shrink-0 items-center">
              <button
                onClick={goBack}
                aria-label="Back"
                className="glass-btn relative z-10 ml-0 flex h-[clamp(2.25rem,min(9vw,4.4vh),2.5rem)] w-[clamp(2.25rem,min(9vw,4.4vh),2.5rem)] shrink-0 items-center justify-center text-white/75"
              >
                <ChevronLeft size={17} strokeWidth={1.75} />
              </button>

              <div className="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2">
                {[1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className={`h-2 rounded-full ${
                      dot === step
                        ? 'w-[clamp(1.4rem,6.8vw,1.75rem)] bg-white'
                        : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <div
                className="ml-auto h-[clamp(2rem,min(8.5vw,4.1vh),2.25rem)] w-[clamp(2rem,min(8.5vw,4.1vh),2.25rem)] shrink-0"
                aria-hidden="true"
              />
            </div>

            {step === 2 && (
              <div className="flex min-h-0 flex-1 flex-col items-center">
              <div className="flex min-h-0 w-full flex-1 flex-col items-center pt-[3vh]">
                <div
                  data-reveal
                  className="relative flex h-[clamp(7.5rem,17vh,9rem)] w-full shrink-0 items-center justify-center overflow-visible pt-[clamp(1.2rem,4.4vh,2.6rem)]"
                >
                <div className="relative flex h-[clamp(6rem,28vw,7.6rem)] w-[clamp(8.6rem,42vw,11rem)] scale-90 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[clamp(5.2rem,13.5vh,6.8rem)] w-[clamp(13rem,82vw,20rem)] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg]"
                  >
                    <defs>
                      <linearGradient id="orbitBack" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
                        <stop offset="45%" stopColor="#ffffff" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.14" />
                      </linearGradient>
                    </defs>
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="49.5"
                      ry="49.5"
                      fill="none"
                      stroke="url(#orbitBack)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-30 h-[clamp(5.2rem,13.5vh,6.8rem)] w-[clamp(13rem,82vw,20rem)] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg]"
                  >
                    <defs>
                      <linearGradient id="orbitFront" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                        <stop offset="24%" stopColor="#ffffff" stopOpacity="0.28" />
                        <stop offset="38%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="62%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="76%" stopColor="#ffffff" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0.5 50 A 49.5 49.5 0 0 1 99.5 50"
                      fill="none"
                      stroke="url(#orbitFront)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <div className="relative z-20 flex h-full w-full rotate-[15deg] items-center justify-center rounded-[28px] border border-white/35 bg-white/10 shadow-[inset_2px_2px_3px_rgba(255,255,255,0.45),inset_-2px_-2px_6px_rgba(0,0,0,0.15),0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur-[20px] backdrop-saturate-[1.4]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/25 via-transparent to-white/5"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-[1px] rounded-[27px] border border-white/15"
                    />
                    <PhantomMark className="relative h-[52%] w-[52%] -rotate-[15deg] drop-shadow-[0_4px_14px_rgba(171,159,242,0.25)]" />
                  </div>

                  <Sparkle
                    id="sparkleLarge"
                    className="absolute -top-[22%] -right-[16%] z-40 h-[clamp(1.2rem,4.6vw,1.7rem)] w-[clamp(1.2rem,4.6vw,1.7rem)]"
                  />
                  <Sparkle
                    id="sparkleSmall"
                    className="absolute top-[54%] -left-[26%] z-40 h-[clamp(0.6rem,2.3vw,0.85rem)] w-[clamp(0.6rem,2.3vw,0.85rem)]"
                  />
                </div>
              </div>

              <h2 className="mt-[clamp(1rem,3vh,1.9rem)] shrink-0 text-center text-[clamp(2rem,9.5vw,2.55rem)] leading-[1.05] font-semibold tracking-tight [text-shadow:0_6px_24px_rgba(3,10,22,0.35)]">
                <span className="block text-white">Connect your</span>
                <span className="block text-[#B3A5F5]">wallet</span>
              </h2>

              <p className="mt-[clamp(0.6rem,1.4vh,0.9rem)] max-w-[min(76%,16.5rem)] shrink-0 text-center text-[clamp(12.5px,3.75vw,15px)] leading-relaxed font-normal text-white/70 [text-shadow:0_2px_12px_rgba(3,10,22,0.35)]">
                Collect the rewards you earn as you explore
              </p>

              <div className="mt-[2.5vh] w-full shrink-0">
              <div data-reveal className="mt-[clamp(1.2rem,4.4vh,2.6rem)] w-full shrink-0">
                <div className="flex h-[clamp(3.9rem,9.7vh,4.9rem)] w-full items-center gap-3 rounded-2xl border border-white/25 bg-white/10 pr-[4%] pl-[5%] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_32px_-18px_rgba(2,12,27,0.55)] backdrop-blur-xl">
                  <PhantomMark className="h-[clamp(2rem,11vw,2.7rem)] w-[clamp(2rem,11vw,2.7rem)] shrink-0" />

                  <div className="min-w-0 shrink-0">
                    <p className="truncate text-[clamp(15px,4.8vw,18.5px)] leading-tight font-semibold text-white">Phantom</p>
                    <p className="truncate text-[clamp(10.5px,3.3vw,13px)] leading-tight text-white/55">Solana Wallet</p>
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                    {walletConnected ? (
                      <>
                        <div className="min-w-0 text-right">
                          <p className="truncate text-[clamp(11px,3.4vw,13px)] leading-tight font-semibold text-emerald-300">
                            Connected
                          </p>
                          <p className="truncate text-[clamp(10px,3vw,12px)] leading-tight text-white/55">
                            {walletAddress}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleDisconnect}
                          aria-label="Disconnect wallet"
                          className="flex h-[clamp(1.8rem,4.4vh,2.2rem)] w-[clamp(1.8rem,4.4vh,2.2rem)] shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white/75 backdrop-blur-md transition-colors duration-200 hover:bg-white/25 hover:text-white"
                        >
                          <X size={15} strokeWidth={2} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={handleConnect}
                        disabled={connecting}
                        aria-label="Connect with Phantom"
                        className="inline-flex h-[clamp(2.1rem,5vh,2.6rem)] w-[clamp(4.3rem,20vw,5.2rem)] shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-[clamp(11.5px,3.4vw,13px)] font-semibold text-white outline-none backdrop-blur-md transition-[background-color,border-color,filter,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] hover:scale-[1.02] hover:border-white/45 hover:bg-white/20 hover:brightness-110 focus:outline-none focus-visible:outline-none active:scale-[0.98] disabled:opacity-80"
                      >
                        {connecting ? (
                          <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
                        ) : (
                          'Connect'
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {walletConnected && (
                <button
                  type="button"
                  onClick={() => goForward(3)}
                  className="glass-btn mt-[clamp(0.9rem,3vh,1.9rem)] inline-flex h-[clamp(2.6rem,6vh,3.1rem)] w-full shrink-0 items-center justify-center text-[clamp(13px,3.6vw,15px)] font-semibold text-white"
                >
                  <span className="relative z-[3]">Continue</span>
                </button>
              )}

              <ul data-reveal className="mt-[clamp(0.9rem,3vh,1.9rem)] mb-[3vh] flex w-full shrink-0 items-stretch">
                <li className="flex flex-1 flex-col items-center gap-2 px-1 text-center">
                  <Gift size={22} strokeWidth={1.5} className="shrink-0 text-[#B3A5F5]" />
                  <span className="text-[clamp(10.5px,3.2vw,12.5px)] leading-snug text-white/80">Get your rewards</span>
                </li>
                <li aria-hidden="true" className="my-auto h-[clamp(2rem,4.6vh,2.75rem)] w-px shrink-0 bg-white/20" />
                <li className="flex flex-1 flex-col items-center gap-2 px-1 text-center">
                  <MapPin size={22} strokeWidth={1.5} className="shrink-0 text-[#B3A5F5]" />
                  <span className="text-[clamp(10.5px,3.2vw,12.5px)] leading-snug text-white/80">Save your journey</span>
                </li>
                <li aria-hidden="true" className="my-auto h-[clamp(2rem,4.6vh,2.75rem)] w-px shrink-0 bg-white/20" />
                <li className="flex flex-1 flex-col items-center gap-2 px-1 text-center">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[22px] w-[22px] shrink-0 text-[#B3A5F5]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <ellipse cx="12" cy="16.6" rx="7.2" ry="2.9" />
                    <ellipse cx="12" cy="11.8" rx="7.2" ry="2.9" />
                    <ellipse cx="12" cy="7" rx="7.2" ry="2.9" />
                  </svg>
                  <span className="text-[clamp(10.5px,3.2vw,12.5px)] leading-snug text-white/80">
                    Store your tokens
                  </span>
                </li>
              </ul>
              </div>
              </div>

              {!walletConnected && (
                <div className="mt-auto flex w-full shrink-0 flex-col items-center px-[6%] pt-[clamp(0.8rem,2.4vh,1.6rem)] pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
                  <div className="flex w-full items-center gap-3">
                    <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
                    <button
                      type="button"
                      onClick={handleSkip}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-1 py-2 text-[clamp(12.5px,3.6vw,14px)] font-medium text-white/85 outline-none transition-colors duration-200 [-webkit-tap-highlight-color:transparent] hover:text-white focus:outline-none focus-visible:outline-none"
                    >
                      Skip for now
                      <ArrowRight size={15} strokeWidth={1.75} />
                    </button>
                    <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
                  </div>
                </div>
              )}
              </div>
          )}

          {step === 3 && (
            <SelectList
              items={DESTINATIONS}
              value={language}
              onChange={setLanguageChoice}
              title="Where are you going?"
              placeholder="Search countries..."
              activeLabel="country"
              actionLabel="Continue"
              onConfirm={confirmLanguage}
              confirmDisabled={!language}
            />
          )}

          {step === 4 && (
            <SelectList
              items={CURRENCIES}
              value={currencyChoice}
              onChange={setCurrencyChoice}
              title="Your currency"
              placeholder="Search currencies..."
              activeLabel="currency"
              actionLabel="Start"
              onConfirm={finish}
              confirmDisabled={!currencyChoice}
              iconPosition="left"
              renderIcon={(item) => {
                const symbol = CURRENCY_SYMBOLS[item.id] ?? item.id
                return (
                  <span
                    className={`font-semibold text-white/70 ${
                      symbol.length > 2 ? 'text-[11px]' : 'text-base'
                    }`}
                  >
                    {symbol}
                  </span>
                )
              }}
            />
          )}
          </div>
        </StepTransition>
      </div>

      {successPhase && (
        <div
          className="absolute inset-0 z-[80] flex items-center justify-center"
          role="status"
          aria-live="polite"
        >
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-slate-950/70 backdrop-blur-md ${
              successPhase === 'in' ? 'wallet-success-in' : 'wallet-success-out'
            }`}
          />
          <div
            className={`relative ${
              successPhase === 'in' ? 'wallet-success-in' : 'wallet-success-out'
            }`}
          >
            <div className="wallet-check-pop flex h-[clamp(4.5rem,20vw,5.5rem)] w-[clamp(4.5rem,20vw,5.5rem)] items-center justify-center rounded-full bg-emerald-500 shadow-[0_16px_40px_-12px_rgba(16,185,129,0.7)]">
              <svg viewBox="0 0 52 52" aria-hidden="true" className="h-[62%] w-[62%]">
                <path
                  d="M14 27.5 23 36.5 39 18"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="wallet-check-draw"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}