"use client";

import styled from "styled-components";
import { mediaQuery } from "@/styles/mediaQueries";

export const Card = styled.article`
  background: ${({ theme }) => theme.colors.background};
  display: flex;
  flex-direction: column;
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  background-color: #c0c0c0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  ${mediaQuery.mobile(`
    height: 180px;
  `)}
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const Content = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  flex: 1;
  text-align: center;
`;
