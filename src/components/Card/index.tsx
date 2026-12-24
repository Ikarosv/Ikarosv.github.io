import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface CardProps {
  children: React.ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={twMerge(
        'border border-solid border-gray max-w-xs card h-full',
        className,
      )}
    >
      {children}
    </div>
  )
}
