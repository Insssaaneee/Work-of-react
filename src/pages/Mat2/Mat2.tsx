import { useState } from 'react';

import "./Mat.css";

const Mat = () => {
    const [x1, setX1] = useState("1");
    const [x2, setX2] = useState("3");
    const [y1, setY1] = useState("-1");
    const [y2, setY2] = useState("2");
    const [result1, setResult1] = useState("7");
    const [result2, setResult2] = useState("16");
    const [x, setX] = useState("");
    const [y, setY] = useState("");

    const matrix2 = (x1: string, x2: string, y1: string, y2: string) => {
        return Number(x1) * Number(y2) - Number(x2) * Number(y1)
    }

    const decide = () => {
        const GLo = matrix2(x1, x2, y1, y2);
        const Ox = matrix2(result1, result2, y1, y2);
        const Oy = matrix2(x1, x2, result1, result2);

        setX(String(Ox / GLo));
        setY(String(Oy / GLo));

    }

    return (
        <div>
            <h1>Матрица 2x2</h1>
            <div>
                <input className="matrix-input" type="text" value={x1} onChange={(e) => setX1(e.target.value)} />
                <input className="matrix-input" type="text" value={y1} onChange={(e) => setY1(e.target.value)} />
                <input className="matrix-input" type="text" value={result1} onChange={(e) => setResult1(e.target.value)} />
            </div>
            <div>
                < input className="matrix-input" type="text" value={x2} onChange={(e) => setX2(e.target.value)} />
                < input className="matrix-input" type="text" value={y2} onChange={(e) => setY2(e.target.value)} />
                < input className="matrix-input" type="text" value={result2} onChange={(e) => setResult2(e.target.value)} />
            </div>
            <div>
                <button className="btn" onClick={decide}> Решить </button>
            </div>
            <div>
                <p>X : {x}</p>
                <p>Y: {y}</p>
            </div>
        </div>

    )
}

export default Mat;