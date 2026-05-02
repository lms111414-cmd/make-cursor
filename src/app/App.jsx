import { useState } from "react";
import { LoadingPage } from "../pages/LoadingPage";
import { OnboardingPage } from "../pages/OnboardingPage";
import { ResultPage } from "../pages/ResultPage";
import { StartPage } from "../pages/StartPage";
import { ROUTES } from "./routes";

export function App() {
  const [route, setRoute] = useState(ROUTES.START);
  const [answers, setAnswers] = useState({});

  const moveStart = () => setRoute(ROUTES.START);
  const moveOnboarding = () => setRoute(ROUTES.ONBOARDING);
  const moveLoading = () => setRoute(ROUTES.LOADING);
  const moveResult = () => setRoute(ROUTES.RESULT);

  if (route === ROUTES.START) {
    return <StartPage onStart={moveOnboarding} />;
  }

  if (route === ROUTES.ONBOARDING) {
    return (
      <OnboardingPage
        onComplete={(submittedAnswers) => {
          setAnswers(submittedAnswers);
          moveLoading();
        }}
      />
    );
  }

  if (route === ROUTES.LOADING) {
    return <LoadingPage onDone={moveResult} />;
  }

  return <ResultPage answers={answers} onRetry={moveStart} />;
}
