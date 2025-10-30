import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Card as ShadcnCard,
} from "@/components/ui/card";
import './styles/liquid-glass.css';

export const cardVariants = cva("", {
  variants: {

  },
  defaultVariants: {
  },
});

export interface LiquidGlassCardProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

function LiquidGlassCard({ ...props }: LiquidGlassCardProps) {
  const { className } = props;

  return (
    <div
      className={cn(
        "relative rounded-xl liquid-glass liquid-glass-card",
        className
      )}
    >
      <ShadcnCard
        {...props}
        className={cn(
          "rounded-none border-0 !w-full bg-transparent shadow-none",
          className
        )}
      />
    </div>
  );
}

export {
  LiquidGlassCard,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
}