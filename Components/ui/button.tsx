import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const buttonVariants = cva("action", {
  variants: {
    variant: { outline: "", primary: "action-primary", icon: "control-icon" },
  },
  defaultVariants: { variant: "outline" },
});

// shadcn/ui Button, with the portfolio's existing action styles.
export function Button({ asChild, variant, className, ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "button";
  return <Component data-slot="button" className={buttonVariants({ variant, className })} {...props} />;
}
