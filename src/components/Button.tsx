import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
  className?: string; // The '?' means this prop is optional
  size?: 'sm' | 'default' | 'lg'; // Restricts size to specific string options
  children: React.ReactNode; // Correct type for nested JSX/text elements
}

export const Button = ({ className ="", size = 'default', children, ...props }: ButtonProps) => {
    const baseClasses = "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };
    const classes = `${baseClasses} ${sizeClasses[size]} ${className}`; // Use default size if none is provided

    
    return (
        <button className={classes} {...props}>
            <span className="relative flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );

};