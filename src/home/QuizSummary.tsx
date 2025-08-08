import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAppSelector } from "@/redux/hook";

const getPerformance = (persentate: number) =>{
    if(persentate >= 80){
        return{
            rating: "Exelent", color: "bg-green-800",
            comment: "Great job"
        }
    }else if(persentate >= 50){
        return{
            rating: "Good", color: "bg-yellow-500",
            comment: "Nice job, Keep practicing"
        }
    }else if(persentate >= 30){
        return{
            rating: "Needs Improvment", color: "bg-yellow-500",
            comment: "It's Ok, Keep practicing"
        }
    }else if(persentate < 30){
        return{
            rating: "Poor", color: "bg-red-500",
            comment: "Not done yet, Keep practicing"
        }
    }
      // 🔹 fallback/default return
    return { rating: "", color: "", comment: "" };
}

const QuizSummary = () => {

    const {questions, userAnswer} = useAppSelector((state) => state.quiz)
    
    const corrAnscount = questions.filter((q, index) => 
        q.correctAnswer === userAnswer[index]
    ).length

   const correctPercentage =  (corrAnscount *100) / questions.length 

    const {rating, color, comment}: {rating: string; color:string; comment: string} = getPerformance(correctPercentage)


  return (
    <Card className="w-lg p-6 mx-auto shadow-xl rounded-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Quiz Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <h3 className="text-xl font-medium mb-2">You got {corrAnscount} out of {questions.length}</h3>

        {/* //progress bar */}
        <div className="mb-4">
          <Progress value={corrAnscount} className={`h-4 rounded-full ${color}`} />
        </div>

        <div className="flex flex-col justify-between">

          <div className="flex justify-between">
            <span className="text-sm font-semibold">{correctPercentage}% </span>
            <span className={`text-sm font-semibold`}>Performance: {rating}</span>
          </div>

          <div>
            <p>
              <strong>Incorrect Answer:</strong> {userAnswer.length - corrAnscount}
            </p>
          </div>

          <div className="my-4 text-sm">
            <p>{comment}</p>
          </div>

        </div>
      </CardContent>
    </Card>
  );
};

export default QuizSummary;
