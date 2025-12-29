import { Header } from "./components/header/Header"
import { PricingComponent } from "./components/pricing-component/PricingComponent"
import { AppWrapper } from "./App.styles"

export const App = () => {
  return (
    <AppWrapper>
      <Header />
      <PricingComponent />
    </AppWrapper>
  )
}
