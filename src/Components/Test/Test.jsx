import React from 'react'

function Test({ questionsLength, dispatch }) {
    return (
        <>
            <h1>{questionsLength} ta Savol ga javob bering React</h1>
            <button className='start btn btn-ui' onClick={() => dispatch({ type: "start" })}>Start the test</button>
        </>
    )
}

export default Test