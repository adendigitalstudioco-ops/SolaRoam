export default function ProfileBackdrop() {
  return (
    <div aria-hidden="true" className="app-fixed-backdrop">
      <div
        className="absolute inset-0 min-h-[100dvh]"
        style={{ background: 'linear-gradient(180deg, #EEF0FC 0%, #FFFFFF 100%)' }}
      />
      <div className="app-dot-grid app-dot-grid--profile absolute inset-0 min-h-[100dvh]" />
    </div>
  )
}
