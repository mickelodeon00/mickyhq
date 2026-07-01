'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { useLocation, useWeather, formatLocation } from '@/hooks/location'

const SOCIALS = [
  { href: 'https://github.com/mickelodeon00',                          icon: FaGithub,   label: 'GitHub'   },
  { href: 'https://x.com/Mickelodeon00',                              icon: FaXTwitter, label: 'X'        },
  { href: 'https://www.linkedin.com/in/micheal-akingbade-90038225a/', icon: FaLinkedin, label: 'LinkedIn' },
] as const

function LocationWeather() {
  const { data: location, isLoading: locLoading } = useLocation()
  const { data: weather,  isLoading: wxLoading  } = useWeather(location?.latitude, location?.longitude)

  if (locLoading || wxLoading) {
    return (
      <div className="flex items-center gap-3">
        <div className="h-4 w-10 rounded bg-muted animate-pulse" />
        <div className="h-4 w-24 rounded bg-muted animate-pulse" />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      {weather && (
        <span className="flex items-center gap-1.5">
          <Image
            src={weather.icon}
            alt={weather.condition}
            width={24}
            height={24}
            className="object-contain"
          />
          <span className="font-mono">{Math.round(weather.temperature)}°C</span>
        </span>
      )}
      <span className="flex items-center gap-1.5">
        <MapPin size={13} />
        <span className="font-mono">{formatLocation(location)}</span>
      </span>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="py-5">
      <div className="container-base flex items-center justify-between">

        <span className="font-mono text-sm text-muted-foreground">
          ©{new Date().getFullYear()}
        </span>

        <LocationWeather />

        <div className="flex items-center gap-5">
          {SOCIALS.map(({ href, icon: Icon, label }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Icon size={17} />
            </Link>
          ))}
        </div>
      </div>

    </footer>
  )
}