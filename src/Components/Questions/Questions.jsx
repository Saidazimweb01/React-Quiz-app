import React from 'react'

function Questions({ questions, dispatch, answer, points, index, questionsLength, maxPoints, seconds }) {
    console.log(questions);
    const isAnswer = answer !== null

    return (
        <>
            <progress max={questionsLength} value={index + Number(answer !== null)}></progress>
            <p className='text'>{index + 1}/{questionsLength}</p>
            <p className='text'>{points}/{maxPoints}</p>


            <h2 className=''>{questions.question}</h2>

            <div className="options">
                {
                    questions.options.map((el, index) => (
                        <button onClick={() => dispatch({ type: "test", payload: index })} className={`btn btn-option ${isAnswer ? questions.correctOption == index ? "correct" : "wrong" : ""} ${answer == index ? "answer" : ""}`} key={index} disabled={isAnswer}>{el}</button>
                    ))
                }
            </div>

            {isAnswer && (
                index == questionsLength - 1 ? (
                    <button className='btn btn-ui' onClick={() => dispatch({ type: "finish" })}>Finish the test✅</button>
                )
                    :
                    (
                        <button className='btn btn-ui' onClick={() => dispatch({ type: "next" })}>Next question⏭️</button>
                    )
            )}

<button className='btn'>Time: {seconds}</button>
        </>

    )
}

export default Questions