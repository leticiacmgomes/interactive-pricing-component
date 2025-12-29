import { styled } from "styled-components";
import patternCircles from '../../assets/images/pattern-circles.svg'

export const HeaderContainer = styled.header`
    background: url("${patternCircles}") no-repeat center;
    height: 210px;
    display: grid;
    justify-items: center;
    gap: 1rem;
`;

export const Title = styled.h1`
    font-size: 1.3rem;
    font-weight: 800;
    color: hsl(227, 35%, 25%);
    align-self: end;

    @media screen and (min-width: 1200px) {
        font-size: 2rem;
    }
`;

export const Text = styled.div`
    font-size: 15px;
    font-weight: 600;
    line-height: 1.5rem;
    color: hsl(225, 20%, 60%);

    @media screen and (min-width: 1200px) {
        display: flex;
        font-size: 16px;
        gap: 0.3rem;
    }
`;