import { PriceRangeInput } from "./range-input/RangeInput";
import { TogglePlanButton } from "./toggle-plan-button/TogglePlanButton";
import {
  PricingComponentContainer,
  PageviewWrapper,
  PlanInfo,
  Price,
  Division,
  Benefits,
  Benefit,
  StartButton
} from "./PricingComponent.styles";
import { useStore } from "../../store/store";

export const PricingComponent = () => {
  const benefits = [
    "unlimited websites",
    "100% data ownership",
    "email reports",
  ];
  const { selectedPrice, selectedPageviewValue, selectedPlan } = useStore();
  let price = selectedPrice;
  if (selectedPlan === "yearly") {
    const discount = selectedPrice * 12 * 0.25;
    price = selectedPrice * 12 - discount;
  }

  return (
    <PricingComponentContainer>
      <PageviewWrapper>{selectedPageviewValue} pageviews</PageviewWrapper>
      <PriceRangeInput />
      <PlanInfo>
        <Price>${price.toFixed(2)}</Price> / {selectedPlan}
      </PlanInfo>
      <TogglePlanButton />
      <Division />
      <Benefits>
        {benefits.map((benefit) => (
          <Benefit key={benefit}>{benefit}</Benefit>
        ))}
      </Benefits>
      <StartButton>Start my trial</StartButton>
    </PricingComponentContainer>
  );
};
