import { cn } from "@/lib/utils";

export function Card({ className, ...props }) {
  return (
    <div
      className={cn("bg-white border border-gray-200", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return <div className={cn(className)} {...props} />;
}
