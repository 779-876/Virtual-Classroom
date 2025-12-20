import * as React from "react"
import { cn } from "../../lib/utils"

const DropdownMenu = ({ children }) => {
    const [open, setOpen] = React.useState(false);

    return (
        <div className="relative inline-block text-left">
            {React.Children.map(children, child => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, { open, setOpen });
                }
                return child;
            })}
        </div>
    );
};

const DropdownMenuTrigger = React.forwardRef(({ className, children, open, setOpen, asChild, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";
    // If asChild is true, we need to clone the child to add onClick
    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children, {
            onClick: () => setOpen(!open),
            ...props
        });
    }
    return (
        <button
            ref={ref}
            onClick={() => setOpen(!open)}
            className={cn(className)}
            {...props}
        >
            {children}
        </button>
    )
})
DropdownMenuTrigger.displayName = "DropdownMenuTrigger"

const DropdownMenuContent = React.forwardRef(({ className, align = "center", open, setOpen, ...props }, ref) => {
    if (!open) return null;

    return (
        <div
            ref={ref}
            className={cn(
                "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                align === "end" ? "right-0" : "left-0",
                "mt-2",
                className
            )}
            {...props}
        />
    )
})
DropdownMenuContent.displayName = "DropdownMenuContent"

const DropdownMenuItem = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 hover:bg-secondary cursor-pointer",
            className
        )}
        {...props}
    />
))
DropdownMenuItem.displayName = "DropdownMenuItem"

export {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
}
