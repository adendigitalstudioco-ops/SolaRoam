type FlagProps = {
  cc: string
  size?: number
}

export default function Flag({ cc, size = 40 }: FlagProps) {
  return (
    <span
      className="block shrink-0 overflow-hidden rounded-full"
      style={{ width: size, height: size }}
    >
      <span
        className={`fi fis fi-${cc} block h-full w-full`}
        style={{ fontSize: '2.5rem', backgroundSize: 'cover', width: '100%', height: '100%' }}
      />
    </span>
  )
}
