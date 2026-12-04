import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight transition-colors select-none',
  {
    variants: {
      variant: {
        default: 'border-[#89C29D] bg-secondary text-secondary-foreground',
        outline: 'border-border bg-card text-foreground',
        high: 'border-[#E6B0A4] bg-[#FDECE8] text-[#8C2D19]',
        medium: 'border-[#E3C982] bg-[#FEF6DF] text-[#754B00]',
        low: 'border-[#8BC49E] bg-[#B3DEC1] text-[#0A2E36]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge }
