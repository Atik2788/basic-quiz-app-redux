import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { QuizControl } from "./QuizControl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { setAnswer } from "@/redux/features/quizeSlice";
import { quizData } from "./quizData";

const Question = () => {
  const { questions, currentQuestionIndex, userAnswer } = useAppSelector((state) => state.quiz);

  const currentQuestion = questions[currentQuestionIndex];

  const currentAnswer = userAnswer[currentQuestionIndex];
  // console.log(currentAnswer);
  const quizeDataLength = quizData.length;

  const dispatch = useAppDispatch();

  const handleAnswerChange = (ans: string) => {
    dispatch(
      setAnswer({
        questionIndex: currentQuestionIndex,
        answer: ans,
      })
    );
  };

  return (
    <div className="flex flex-col justify-cente">
      <Card className="w-[450px]  mx-auto mb-5">
        <CardHeader>
          <CardTitle>{currentQuestion.question}</CardTitle>
            <h3>Quention {currentQuestionIndex+1} Out of {quizeDataLength}</h3>
        </CardHeader>

        <CardContent>
          <div className="">
            {currentQuestion.options.map((option, index) => (
              <Button
                variant={option === currentAnswer ? "default" : "outline"}
                onClick={() => handleAnswerChange(option)}
                className="w-full mt-3 "
                key={index}
              >
                {option}
              </Button>
            ))}
          </div>
          <QuizControl />
        </CardContent>
      </Card>
    </div>
  );
};

export default Question;
