
import { useState } from 'react';



const Mat3 = () => {
    const [x1, setX1] = useState("1");
    const [y1, setY1] = useState("1");
    const [z1, setZ1] = useState("1");
    const [result1, setResult1] = useState("6");

    const [x2, setX2] = useState("2");
    const [y2, setY2] = useState("-1");
    const [z2, setZ2] = useState("1");
    const [result2, setResult2] = useState("3");

    const [x3, setX3] = useState("1");
    const [y3, setY3] = useState("2");
    const [z3, setZ3] = useState("-1");
    const [result3, setResult3] = useState("2");

    const [x, setX] = useState("");
    const [y, setY] = useState("");
    const [z, setZ] = useState("");

    const matrix3 = (
        a1: string, b1: string, c1: string,
        a2: string, b2: string, c2: string,
        a3: string, b3: string, c3: string
    ) => {
        return (
            Number(a1) * (Number(b2) * Number(c3) - Number(c2) * Number(b3))
            - Number(b1) * (Number(a2) * Number(c3) - Number(c2) * Number(a3))
            + Number(c1) * (Number(a2) * Number(b3) - Number(b2) * Number(a3))
        );
    }

    const decide = () => {
        const GLo = matrix3(
            x1, y1, z1,
            x2, y2, z2,
            x3, y3, z3
        );

        const Ox = matrix3(
            result1, y1, z1,
            result2, y2, z2,
            result3, y3, z3
        );

        const Oy = matrix3(
            x1, result1, z1,
            x2, result2, z2,
            x3, result3, z3
        );

        const Oz = matrix3(
            x1, y1, result1,
            x2, y2, result2,
            x3, y3, result3
        );

        if (GLo === 0) {
            setX("Нет единственного решения");
            setY("Нет единственного решения");
            setZ("Нет единственного решения");
            return;
        }

        setX(String(Ox / GLo));
        setY(String(Oy / GLo));
        setZ(String(Oz / GLo));
    }

    return (
        <div>
            <h1>Матрица 3x3</h1>

            <div>
                <input className="matrix-input" type="text" value={x1} onChange={(e) => setX1(e.target.value)} />
                <input className="matrix-input" type="text" value={y1} onChange={(e) => setY1(e.target.value)} />
                <input className="matrix-input" type="text" value={z1} onChange={(e) => setZ1(e.target.value)} />
                <input className="matrix-input" type="text" value={result1} onChange={(e) => setResult1(e.target.value)} />
            </div>

            <div>
                <input className="matrix-input" type="text" value={x2} onChange={(e) => setX2(e.target.value)} />
                <input className="matrix-input" type="text" value={y2} onChange={(e) => setY2(e.target.value)} />
                <input className="matrix-input" type="text" value={z2} onChange={(e) => setZ2(e.target.value)} />
                <input className="matrix-input" type="text" value={result2} onChange={(e) => setResult2(e.target.value)} />
            </div>

            <div>
                <input className="matrix-input" type="text" value={x3} onChange={(e) => setX3(e.target.value)} />
                <input className="matrix-input" type="text" value={y3} onChange={(e) => setY3(e.target.value)} />
                <input className="matrix-input" type="text" value={z3} onChange={(e) => setZ3(e.target.value)} />
                <input className="matrix-input" type="text" value={result3} onChange={(e) => setResult3(e.target.value)} />
            </div>

            <div>
                <button className="btn" onClick={decide}>Решить</button>
            </div>

            <div>
                <p>X: {x}</p>
                <p>Y: {y}</p>
                <p>Z: {z}</p>
            </div>
        </div>
    );
}

export default Mat3;

