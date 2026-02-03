"use client";

import styled from "styled-components";
import { mediaQuery } from "@/styles/mediaQueries";

export const StyledButton = styled.button<{
  $variant?: "primary" | "secondary";
}>`
  padding: ${({ theme }) => theme.spacing.base}
    ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme, $variant }) =>
    $variant === "primary" ? theme.colors.primary : theme.colors.secondary};
  color: ${({ theme, $variant }) =>
    $variant === "primary"
      ? theme.colors.text.white
      : theme.colors.text.primary};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: capitalize;
  display: inline-block;
  width: auto;

  ${mediaQuery.mobile(`
    width: 100%;
  `)}

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
