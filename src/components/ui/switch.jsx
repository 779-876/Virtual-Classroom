import * as React from "react"
import { cn } from "../../lib/utils"

const Switch = React.forwardRef(({ className, checked, onCheckedChange, ...props }, ref) => {
    const [localChecked, setLocalChecked] = React.useState(checked || false);

    // Sync with prop if provided
    React.useEffect(() => {
        if (checked !== undefined) {
            setLocalChecked(checked);
        }
    }, [checked]);

    const toggle = () => {
        const newState = !localChecked;
        setLocalChecked(newState);
        if (onCheckedChange) {
            onCheckedChange(newState);
        }
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={localChecked}
            data-state={localChecked ? "checked" : "unchecked"}
            ref={ref}
            onClick={toggle}
            className={cn(
                "peer inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
                className
            )}
            {...props}
        >
            <span
                data-state={localChecked ? "checked" : "unchecked"}
                className={cn(
                    "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
                )}
            />
        </button>
    )
})
Switch.displayName = "Switch"

export { Switch }
