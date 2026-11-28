import { useRemoteImage } from '../../utils/useRemoteImage'

const RIO_OPTIONS = {
  localSources: ['/images/rio-christ.jpg'],
  fallbackTitles: ['Rio de Janeiro'],
  usePicsumFallback: false,
}

export default function RioBackground() {
  const url = useRemoteImage('Christ the Redeemer (statue)', 'rio-christ', RIO_OPTIONS)

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg,#1E3A8A,#0F172A)' }}
      />
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center blur-[8px] transition-opacity duration-[400ms]"
        style={{
          backgroundImage: url ? `url("${url}")` : undefined,
          opacity: url ? 1 : 0,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-slate-950/86" />
    </div>
  )
}
