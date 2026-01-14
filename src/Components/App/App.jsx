import React, { useEffect, useReducer } from 'react'
import Header from '../Header/Header'
import axios from 'axios'
import Main from '../Main/Main'
import Loader from '../Loader/Loader'
import Error from '../Error/Error'
import Test from '../Test/Test'
import Questions from '../Questions/Questions'
import Finish from '../Finish/Finish'
// import Finish from '../Finish/Finish'
// import Header from '../Header/Header'
// import Header from '../Header/Header'

const initialState = {
  status: "loading",
  questions: [],
  index: 0,
  answer: null,
  points: 0,
  seconds: 0





}

function reducer(state, action) {
  switch (action.type) {
    case "fetchingStart":
      return { ...state, status: "loading" }
    case "fetchingEnd":
      return { ...state, status: "start", questions: action.payload, seconds: action.payload.length * 30 }
    case "timer":
      return { ...state, seconds: state.seconds - 1 }
    case "err":
      return { ...state, status: "error" }
    case "start":
      return { ...state, status: "test" }
    case "test":
      const questionsPoint = state.questions.at(state.index)

      return { ...state, answer: action.payload, points: action.payload == questionsPoint.correctOption ? state.points + questionsPoint.points : state.points }
    case "next":


      return { ...state, index: state.index + 1, answer: null, }

    case "finish":
      return { ...state, status: "end" }
    case "restart":
      return { ...state, answer: null, points: 0, status: "start", index: 0, seconds: state.questions.length * 30 }

    default:
      throw new Error("Bizda bunday action yo'q")
  }
}

function App() {
  const [{ status, questions, index, answer, points, seconds }, dispatch] = useReducer(reducer, initialState)


  // console.log(points);

  const maxPoints = questions.reduce((total, curr) => total + curr.points, 0)

  // console.log(maxPoints);
  const minutes = Math.floor(seconds / 60)
  const sec = seconds % 60

  useEffect(() => {
    dispatch({ type: "fetchingStart" })

    axios.get("http://localhost:3000/questions")
      .then((res) => {
        dispatch({ type: "fetchingEnd", payload: res.data })
      })
      .catch((err) => {
        dispatch({ type: "err" })
      })
  }, [])

  const questionsLength = questions.length


  useEffect(() => {
    if (status !== "test") return
    if (seconds == 0) {

      dispatch({ type: "finish" })
      return
    }
    const timer = setInterval(() => {
      dispatch({ type: "timer" })
    }, 1000)


    return () => clearInterval(timer)
  }, [status, seconds, dispatch])

  // console.log(seconds);


  // console.log(answer);

  return (
    <>
      <div className='app'>
        <Header />
        <Main>
          {status == "loading" && <Loader />}
          {status == "error" && <Error />}
          {status == "start" && <Test questionsLength={questionsLength} dispatch={dispatch} />}
          {status == "test" && <Questions maxPoints={maxPoints} index={index} questions={questions[index]} dispatch={dispatch} seconds={seconds} questionsLength={questionsLength} answer={answer} points={points} />}
          {status == "end" && <Finish dispatch={dispatch} questionsLength={questionsLength} seconds={seconds} maxPoints={maxPoints} points={points} />}
        </Main>
      </div>
    </>
  )


}

export default App