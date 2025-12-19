import { useState } from "react";

export default function Reviewcard() {
    // States
    const [result, setResult] = useState(0)
    const [submit, setSubmit] = useState(false)

    // UI
    const ratings = [1,2,3,4,5]
    const ratingEntry = ratings.map((item, index) => (
        <button key={index} onClick={handleClick} className="rating-btn" value={item}>{item}</button>
    ))
    // handle function
    function handleClick(e) {
        e.preventDefault()
        setResult(e.currentTarget.value)
    }
    function handleSubmit() {
        setSubmit(true)
    }

    return (
        <section>
            { !submit 
                ? <div className="containerPro card">
                    <picture className="icon">
                        <img src='/images/icon-star.svg' alt="A orange rating star" />
                    </picture>
                    <h1>How did we do?</h1>
                    <p>Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!</p>
                    <div className="flex justify-between items-center gap-3">
                        {ratingEntry}
                    </div>
                    <button onClick={handleSubmit} className="primary-btn">Submit</button>
                </div>
                
                : <div className="containerPro card lg:py-[40px] lg:px-[36px]">
                    <picture>
                        <img className="mx-auto" src='/images/illustration-thank-you.svg' alt="A pos card is processing the result" />
                    </picture>
                    <p className="rounded-4xl py-2 px-6 bg-Grey900 text-Orange500 mx-auto max-w-[250px]">You selected {result} out of 5</p>
                    <h1 className="text-center">Thank you!</h1>
                    <p className="text-center max-w-[350px]">We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!</p>
                </div>
            }
        </section>
    )
}

