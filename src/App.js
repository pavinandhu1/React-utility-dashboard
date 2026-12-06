
import React from 'react';
import Counter from './Counter';
import RandomNumber from './RandomNumber';
import './App.css';

function App() {

    return (
        <div className="container">

            <h1>React Utility Dashboard</h1>

            <div className="dashboard">

                <Counter />

                <RandomNumber />

            </div>

        </div>
    );
}

export default App;
