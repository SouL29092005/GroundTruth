import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-ring disabled:pointer-events-none disabled:opacity-45 select-none',
  {
    variants: {
      variant: {
        default:
          'bg-[#f3f4f6] text-[#0e0f12] hover:bg-white shadow-sm active:scale-[0.98]',
        primary:
          'bg-emerald-500 text-[#04140e] hover:bg-emerald-400 shadow-[0_0_24px_-8px_rgba(52,211,153,0.65)] active:scale-[0.98] font-semibold',
        emergency:
          'bg-[#e11d48] text-white hover:bg-[#f43f5e] shadow-[0_0_24px_-8px_rgba(244,63,94,0.75)] active:scale-[0.98]',
        secondary:
          'bg-[#20232a] text-[#e5e7eb] border border-white/10 hover:bg-[#272b34] hover:border-white/20',
        outline:
          'bg-transparent border border-white/12 text-[#e5e7eb] hover:bg-white/[0.05] hover:border-white/22',
        ghost:
          'bg-transparent text-[#9ca3af] hover:text-[#f3f4f6] hover:bg-white/[0.06]',
        danger:
          'bg-rose-500/15 text-rose-300 border border-rose-500/35 hover:bg-rose-500/25',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3 text-xs rounded-md',
        lg: 'h-11 px-6 text-sm rounded-lg',
        icon: 'h-9 w-9 p-0',
        iconSm: 'h-8 w-8 p-0 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
