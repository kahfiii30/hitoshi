import React from 'react';
import { cn } from '../utils/cn';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background active:scale-95";
  
  const variants = {
    primary: "bg-accent text-background hover:bg-accent-hover shadow-lg hover:shadow-accent/25",
    secondary: "bg-secondary text-foreground hover:bg-secondary/80 border border-border/50",
    outline: "border border-border text-foreground hover:border-accent hover:text-accent",
    ghost: "text-foreground hover:bg-secondary/50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  if (props.href) {
    return (
      <a 
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
