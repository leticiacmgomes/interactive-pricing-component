import { useStore } from "../../../store/store";
import {
  TogglePlanButtonWrapper,
  Toggle,
  DescriptionText,
  DiscountWrapper
} from "./TogglePlanButton.styles";

export const TogglePlanButton = () => {
  const { setSelectedPlan } = useStore()
  const handlePlanChange = (e) => {
    const isChecked = e.target.checked

    if (isChecked) {
      setSelectedPlan('yearly')
    }
    else {
      setSelectedPlan('monthly')
    }
  }

  return (
    <TogglePlanButtonWrapper>
      <DescriptionText>monthly billing</DescriptionText>
      <Toggle>
        <input type="checkbox" onChange={handlePlanChange} />
      </Toggle>
      <DescriptionText>yearly billing <DiscountWrapper>25%</DiscountWrapper></DescriptionText>
    </TogglePlanButtonWrapper>
  );
};
