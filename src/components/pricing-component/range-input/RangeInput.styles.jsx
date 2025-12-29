import { styled } from "styled-components";
import iconSlider from "../../../assets/images/icon-slider.svg";

export const InputWrapper = styled.input`
  appearance: none;
  background: ${({ $progress }) =>
    `linear-gradient(to right, hsl(174, 77%, 80%) 0%, hsl(174, 77%, 80%) ${$progress}%, hsl(224, 65%, 95%) ${$progress}%, hsl(224, 65%, 95%) 100%)`};
  width: 100%;
  height: 0.8rem;
  border-radius: 1rem;
  grid-area: range-input;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: url("${iconSlider}") no-repeat center hsl(174, 86%, 45%);
  }
`;
