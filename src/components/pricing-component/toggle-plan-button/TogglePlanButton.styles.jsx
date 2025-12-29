import { styled } from "styled-components";

export const TogglePlanButtonWrapper = styled.div`
    display: flex;
    justify-content: space-around;
    align-items: center;
    grid-area: toggle-plan-button;

    @media screen and (min-width: 1200px) {
      justify-content: center;
      gap: 2rem;
    }
`;

export const Toggle = styled.label`
  display: grid;
  width: 3rem;
  height: 1.5rem;
  border-radius: 1rem;
  background-color: hsl(223, 50%, 87%);
  position: relative;
  cursor: pointer;

  & input {
    display: none;
  }

  &::after {
    content: '';
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: hsl(0, 0%, 100%);
    position: absolute;
    align-self: center;
    left: 0.3rem;
    transition: 0.3s;
  }

  &:has(input:checked)::after {
    left: calc(100% - 1.3rem);
  }

  &:has(input:checked), &:hover {
    background-color: hsl(174, 86%, 45%);
  }
`;

export const DescriptionText = styled.span`
    font-size: 13px;
    text-transform: capitalize;
    color: hsl(225, 20%, 60%);
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const DiscountWrapper = styled.div`
    padding: 0.2rem 0.5rem;
    font-weight: 600;
    font-size: 10px;
    border-radius: 0.5rem;
    color: hsl(15, 100%, 70%);
    background-color:  hsl(14, 92%, 95%);
`;