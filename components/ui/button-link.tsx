import Link from "next/link"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { type VariantProps } from "class-variance-authority"

/**
 * A Next.js Link styled as a Button.
 * Use this instead of <Button asChild><Link /></Button> since
 * Base UI's Button does not support asChild.
 */
function ButtonLink({
  className,
  variant = "default",
  size = "default",
  href,
  children,
  ...props
}: React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </Link>
  )
}

export { ButtonLink }
