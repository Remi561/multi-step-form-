import Contact from "./components/Contact";
import { Container } from "./components/Container";
import Interest from "./components/Interest";
import PersonalInfo from "./components/PersonalInfo";
import { useFormStore } from "./store/useFormStore";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

function App() {
  const step = useFormStore((state) => state.step);
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex justify-center items-center h-screen px-3 flex-col gap-6 bg-gray-100">
        <h1 className="text-center">Welcome to the form data</h1>
        <Container>
          {step === 1 ? (
            <PersonalInfo />
          ) : step === 2 ? (
            <Contact />
          ) : (
            <Interest />
          )}
        </Container>
      </div>
    </QueryClientProvider>
  );
}

export default App;
