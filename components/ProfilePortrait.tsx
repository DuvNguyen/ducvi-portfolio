import Image from 'next/image'

interface ProfilePortraitProps {
  name: string
  compact?: boolean
}

export function ProfilePortrait({ name, compact = false }: ProfilePortraitProps) {
  return (
    <div className={`relative aspect-square w-full ${compact ? 'max-w-36 sm:max-w-44' : 'max-w-[23rem]'}`}>
      <div aria-hidden="true" className="absolute inset-[0_0_9%_9%] rounded-full bg-[#8A705C]" />
      <div className="absolute inset-[9%_9%_0_0] overflow-hidden rounded-full bg-zinc-200 ring-4 ring-white">
        <Image
          src="/assets/png/avatar.png"
          alt={name}
          fill
          preload
          sizes={compact ? '(min-width: 640px) 160px, 132px' : '(min-width: 640px) 335px, calc(100vw - 80px)'}
          className="object-cover object-[center_40%]"
        />
      </div>
    </div>
  )
}
