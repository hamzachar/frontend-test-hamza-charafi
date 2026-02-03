import { css } from "styled-components";

export const mediaQuery = {
  mobile: (styles: string) => css`
    @media (max-width: 768px) {
      ${styles}
    }
  `,
  tablet: (styles: string) => css`
    @media (max-width: 1024px) {
      ${styles}
    }
  `,
  desktop: (styles: string) => css`
    @media (max-width: 1440px) {
      ${styles}
    }
  `,
};
