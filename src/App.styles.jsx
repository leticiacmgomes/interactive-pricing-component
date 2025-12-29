import { styled } from "styled-components";
import bgPattern from './assets/images/bg-pattern.svg'

export const AppWrapper = styled.div`
  width: 100vw;
  min-height: 100vh;
  padding: 1.5rem;
  font-family: "Manrope", sans-serif;
  background: url("${bgPattern}") no-repeat hsl(230, 100%, 99%);
`;
