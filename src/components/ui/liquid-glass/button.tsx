import {  cva } from "class-variance-authority";
import type {VariantProps} from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button as ShadcnButton } from "@/components/ui/button";
import './styles/liquid-glass.css'

export const buttonVariants = cva("", {
  variants: {
    size: {
      default: "h-9 px-4 py-2 has-[>svg]:px-3",
      sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
      lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
      icon: "size-9",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface LiquidGlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

export function LiquidGlassButton({ children, asChild, ...props }: LiquidGlassButtonProps) {
  const { size, className } = props;
  return (
    <ShadcnButton
      {...props}
      className={cn(
        "transition-transform relative inline-flex items-center justify-center gap-1.5 liquid-glass liquid-glass-button bg-transparent hover:bg-transparent cursor-pointer outline-none rounded-full hover:scale-[1.05] duration-300 active:scale-[1.02]",
        className
      )}
      size={size}
      asChild={asChild}
    >
      {children}
    </ShadcnButton>
  );
}