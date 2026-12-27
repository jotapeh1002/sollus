"use client";

import { cn } from "cn";
import { Eye, EyeOff } from "lucide-react";
import * as React from "react";

import { Button } from "./button";
import { Input } from "./input";

export type InputPasswordProps = Omit<any, "type" | "icon"> & {
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
};

export const InputPassword = ({
  className,
  disabled,
  readOnly,
  showPasswordLabel = "Show password",
  hidePasswordLabel = "Hide password",
  ...props
}: InputPasswordProps) => {
  const [visible, setVisible] = React.useState(false);
  return (
    <div data-slot="password-input" className="relative min-w-0">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        disabled={disabled}
        readOnly={readOnly}
        className={cn("pr-11 text-[16px]!", className)}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={visible ? hidePasswordLabel : showPasswordLabel}
        aria-pressed={visible}
        className={cn(
          "absolute right-1 bg-transparent! text-white/90 text-sm font-light",
          props.label && props.labelStyle === "static"
            ? "bottom-4.5 translate-y-1/2"
            : "top-1/2 -translate-y-1/2 -translate-x-4"
        )}
        onClick={() => setVisible((current) => !current)}
      >
        {!visible ?"mostrar":"ocultar"}
      </button>
    </div>
  );
};
