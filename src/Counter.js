
import React, { useState } from 'react';

function Counter() {

    const [count, setcount] = useState(0);

    function increment() {
        setcount(count + 1);
    }

    function decrement() {
        if (count > 0) {
            setcount(count - 1);
        }
    }

    function reset() {
        setcount(0);
    }

    return (
        <div className="card counter-card">
            <h2>Counter</h2>

            <h1 className="number">{count}</h1>

            {count === 0 && (
                <p className="message">
                    Minimum limit reached
                </p>
            )}

            <div className="buttons">
                <button onClick={increment}>
                    Increment
                </button>

                <button onClick={decrement}>
                    Decrement
                </button>

                <button onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Counter;
