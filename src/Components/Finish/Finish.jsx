import React from 'react'

function Finish({ dispatch, questionsLength, maxPoints, points, seconds }) {

    const percentage = (points / maxPoints) * 100

    console.log(percentage);



    return (
        <div className="result">
            <h2 className='text'>Test tugadi!</h2>
            <p>Siz {seconds} Sekund  da  {maxPoints} ta ball dan <strong>{points}</strong> ball to‘pladingiz.</p>
            <span>
                {
                    percentage <= 20 ? "🤬" :
                        percentage <= 40 ? "😤" :
                            percentage <= 80 ? "🙂" :
                                "🤗"
                }
            </span>
            <span>Siz <strong>{percentage.toFixed(0)}%</strong> ball oldingiz</span>
            <button className='btn btn-ui' onClick={() => dispatch({ type: "restart" })}>Qaytadan topshirish</button>
        </div>
    )
}

export default Finish