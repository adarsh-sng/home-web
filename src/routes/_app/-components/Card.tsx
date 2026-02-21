import { Link } from "@tanstack/react-router";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
interface CardProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}
interface CardTitleProps extends ComponentPropsWithoutRef<"h3"> {
  children: ReactNode;
}
interface CardDescriptionProps extends ComponentPropsWithoutRef<"p"> {
  children: ReactNode;
}
interface CardLinksProps extends ComponentPropsWithoutRef<"ul"> {
  children: ReactNode;
}
interface CardLinkProps extends ComponentPropsWithoutRef<"Link"> {
  children: ReactNode;
  icon?: ReactNode;
}

const Card = ({ children, className = "", ...props }: CardProps) => {
  return (
    <div
      className={`bg-card rounded-3xl border border-border-soft flex flex-col px-6 py-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardTitle = ({ children, className = "", ...props }: CardTitleProps) => {
  return (
    <h3
      className={`text-xl font-bold text-fg-primary mb-1 font-sans tracking-tight ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
};

const CardDescription = ({
  children,
  className = "",
  ...props
}: CardDescriptionProps) => {
  return (
    <p
      className={`text-sm text-fg-subtle mb-3 leading-relaxed font-sans ${className}`}
      {...props}
    >
      {children}
    </p>
  );
};

const CardLinks = ({ children, className = "", ...props }: CardLinksProps) => {
  return (
    <ul
      className={`
        w-full 
        grid grid-flow-col 
        gap-3 
        overflow-x-auto overflow-y-hidden 
        no-scrollbar items-stretch 
        ${className}
      `}
      {...props}
    >
      {children}
    </ul>
  );
};

const CardLink = ({
  children,
  className = "",
  icon,
  ...props
}: CardLinkProps) => {
  return (
    /* The li is the direct child of the grid; ensure it behaves */
    <li className="flex">
      <Link
        className={`flex items-center justify-center gap-2 w-full h-full px-4 py-6 rounded-xl bg-soft text-[11px] font-semibold font-sans text-fg-muted hover:text-fg-primary transition ${className}`}
      
        rel="noopener noreferrer"
        {...props}
      >
        {icon}
        <span>{children}</span>
      </Link>
    </li>
  );
};

export { Card, CardTitle, CardDescription, CardLinks, CardLink };
