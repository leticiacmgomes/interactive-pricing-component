import { styled } from "styled-components";
import iconCheck from "../../assets/images/icon-check.svg";

export const PricingComponentContainer = styled.main`
  margin: auto;
  display: grid;
  gap: 2.5rem;
  max-width: 650px;
  background-color: hsl(0, 0%, 100%);
  padding: 2rem 1.5rem;
  border-radius: 1rem;
  grid-template: repeat(6, auto) / repeat(1, auto);
  grid-auto-flow: row;
  grid-template-areas:
    "pageview-wrapper"
    "range-input"
    "plan-info"
    "toggle-plan-button"
    "division"
    "benefits"
    "start-button";

  @media screen and (min-width: 1200px) {
    grid-template: repeat(5, auto) / repeat(2, auto);
    grid-template-areas:
      "pageview-wrapper plan-info"
      "range-input range-input"
      "toggle-plan-button toggle-plan-button"
      "division division"
      "benefits start-button";
      place-items: center;
  }
`;

export const PageviewWrapper = styled.strong`
  display: block;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-align: center;
  color: hsl(225, 20%, 60%);
  grid-area: pageview-wrapper;
`;

export const PlanInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: hsl(225, 20%, 60%);
  grid-area: plan-info;
`;

export const Price = styled.strong`
  font-size: 2rem;
  font-weight: 800;
  color: hsl(227, 35%, 25%);
`;

export const Division = styled.hr`
  width: 100%;
  height: 0.1rem;
  background-color: hsl(223, 50%, 87%);
  border: none;
  grid-area: division;
`;

export const Benefits = styled.ul`
  grid-area: benefits;
`;

export const Benefit = styled.li`
  list-style: url("${iconCheck}") inside;
  text-transform: capitalize;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  padding: 0.5rem;
  color: hsl(225, 20%, 60%);
  grid-area: benefit;
`;

export const StartButton = styled.button`
  place-self: center;
  padding: 1rem 3rem;
  font-size: 15px;
  font-weight: 600;
  color: hsl(226, 100%, 87%);
  background-color: hsl(227, 35%, 25%);
  border: none;
  border-radius: 2rem;
  grid-area: start-button;
`;
