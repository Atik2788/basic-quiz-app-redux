import { Button } from "@/components/ui/button"
// import { nextPrevQuection, nextQuestion, prevQuestion } from "@/redux/features/quizeSlice"
import { completeQuize, nextPrevQuection  } from "@/redux/features/quizeSlice"
import { useAppDispatch, useAppSelector } from "@/redux/hook"
import { quizData } from "./quizData"


export const QuizControl = () => {
    const {userAnswer, currentQuestionIndex}  = useAppSelector((state) => state.quiz)
    const dispatch = useAppDispatch()
    const quizeDataLength =  quizData.length;
    // console.log(quizeDataLength, currentQuestionIndex);

    const isAnsSelected = userAnswer[currentQuestionIndex]  !== null;

    // const handleNext = () => {
    //     if(isAnsSelected){
    //         dispatch(nextQuestion())
    //     }
    // }
    // const handlePrevious = () => {
    //     dispatch(prevQuestion())
    // }

    const handleNextPrev = (value:string) =>{
        if(value === "next"){
            if(isAnsSelected){
                dispatch(nextPrevQuection(value))
            }
        }else{
            dispatch(nextPrevQuection(value))
        }
    }

    const handleCompleteQuiz = () =>{
        dispatch(completeQuize())
    }

  return (
    <div className="flex justify-between mt-4 space-x-4">
        {/* <Button variant={currentQuestionIndex === 0 ? "outline": "default"} onClick={handlePrevious} >Previous</Button>
        <Button variant={isAnsSelected ? "default": "outline"} onClick={handleNext}>Next</Button> */}
        <Button variant={currentQuestionIndex === 0 ? "outline": "default"} onClick={() =>handleNextPrev("prev")} >Previous</Button>
        {
             currentQuestionIndex < quizeDataLength-1 ?
             <Button variant={isAnsSelected ? "default": "outline"} onClick={() =>handleNextPrev("next")}>Next</Button>
             : <Button variant={isAnsSelected ? "default": "outline"} onClick={handleCompleteQuiz}>Complete Quiz</Button>
        }
    </div>
  )
}
