import { quizData } from '@/home/quizData'
import { createSlice } from '@reduxjs/toolkit'


interface QuizeState {
    questions: typeof quizData;
    currentQuestionIndex: number;
    userAnswer: (string | number)[]
    quizeComplete: boolean,
}

const initialState: QuizeState = {
    questions: quizData,
    currentQuestionIndex: 0,
    userAnswer: Array(quizData.length).fill(null),
    quizeComplete: false,
}


export const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setAnswer: (state, action)=>{
      const {questionIndex, answer} = action.payload;
      state.userAnswer[questionIndex] = answer;
    },
    nextQuestion: (state) =>{
      if(state.currentQuestionIndex < state.questions.length - 1){
        state.currentQuestionIndex += 1
      }
    },
    prevQuestion: (state) =>{
      if(state.currentQuestionIndex > 0){
        state.currentQuestionIndex -= 1
      }
    },
    nextPrevQuection: (state, action) =>{
      const value = action.payload

      if(value === "next"){
        if(state.currentQuestionIndex < state.questions.length - 1){
        state.currentQuestionIndex += 1
      }
      }else{
        if(state.currentQuestionIndex > 0){
           state.currentQuestionIndex -= 1
        }
    }
    },

    completeQuize: (state) =>{
      state.quizeComplete = true
    }
  }
})

export const {setAnswer, nextQuestion, prevQuestion, nextPrevQuection, completeQuize} = quizSlice.actions;
export default quizSlice.reducer