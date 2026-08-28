import { Home } from "./component/home";
import { StateProvider } from "./context";

export const App = () => {
  return (
    <StateProvider>
      <Home />
    </StateProvider>
  );
};
