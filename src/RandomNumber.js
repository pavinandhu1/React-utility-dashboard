
import React, { useState } from 'react';

function RandomNumber() {

    const [randomNumber, setRandomNumber] = useState(null);

    function generateNumber() {
        var number = Math.floor(Math.random() * 100) + 1;

        setRandomNumber(number);
    }

    return (
        <div className="card random-card">

            <h2>Random Number Generator</h2>

            {randomNumber === null ? (
                <p className="message">
                    No number generated yet
                </p>
            ) : (
                <h1 className="number">
                    {randomNumber}
                </h1>
            )}

            <button onClick={generateNumber}>
                Generate Random Number
            </button>

        </div>
    );
}

export default RandomNumber;
