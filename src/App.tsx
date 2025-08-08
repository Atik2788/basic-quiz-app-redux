import Question from "./home/Question";
import QuizSummary from "./home/QuizSummary";
import { useAppSelector } from "./redux/hook";

function App() {
  const { quizeComplete } = useAppSelector((state) => state.quiz);
  return (
    <>
      <div className="flex flex-col ">
        <h1 className="mx-auto text-7xl mt-5 mb-10">Quize App</h1>
        {!quizeComplete? <Question /> : <QuizSummary/>}
        
      </div>
    </>
  );
}

export default App;
