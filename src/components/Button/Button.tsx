"use client";

import React from "react";
import { StyledButton } from "./Button.styles";

interface ButtonProps {
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
}

export function Button({
  variant = "primary",
  onClick,
  disabled = false,
  children,
  type = "button",
}: ButtonProps) {
  return (
    <StyledButton
      $variant={variant}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </StyledButton>
  );
}
