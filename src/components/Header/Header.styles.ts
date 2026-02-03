"use client";

import styled from "styled-components";
import { mediaQuery } from "@/styles/mediaQueries";

export const HeaderWrapper = styled.header`
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  padding-block: ${({ theme }) => theme.spacing.xxl};
  margin-block: ${({ theme }) => theme.spacing.xxl};
  margin-inline: ${({ theme }) => theme.spacing.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-inline: ${({ theme }) => theme.spacing.lg};
  }
`;

export const HeaderContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg};
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  text-transform: uppercase;

  ${mediaQuery.mobile(`
    font-size: 1.5rem;
  `)}
`;

export const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 0.95rem;
  line-height: 1.6;
  max-width: 700px;
  margin: 0 auto;
`;
