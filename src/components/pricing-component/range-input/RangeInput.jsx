import { useState } from "react";
import { InputWrapper } from "./RangeInput.styles";
import { useStore } from "../../../store/store";

export const PriceRangeInput = () => {
  const PRICES_BY_TIER = [8, 12, 16, 24, 36];
  const PAGEVIEWS_BY_TIER = ["10K", "50K", "100K", "500K", "1M"];
  const { updateSelection } = useStore();
  const [tierIndex, setTierIndex] = useState(2);
  const progressPercentage = (tierIndex / 4) * 100;

  const handleChange = (e) => {
    const newIndex = Number(e.target.value);
    setTierIndex(newIndex);
    updateSelection(PRICES_BY_TIER[newIndex], PAGEVIEWS_BY_TIER[newIndex]);
  };

  return (
    <InputWrapper
      type="range"
      min={0}
      max={4}
      step={1}
      value={tierIndex}
      $progress={progressPercentage}
      onChange={handleChange}
    />
  );
};
