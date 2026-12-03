import { useState } from 'react';

const Mat4 = () => {
    const [a1, setA1] = useState("1");
    const [b1, setB1] = useState("1");
    const [c1, setC1] = useState("1");
    const [d1, setD1] = useState("1");
    const [result1, setResult1] = useState("6");

    const [a2, setA2] = useState("2");
    const [b2, setB2] = useState("-1");
    const [c2, setC2] = useState("1");
    const [d2, setD2] = useState("2");
    const [result2, setResult2] = useState("3");

    const [a3, setA3] = useState("1");
    const [b3, setB3] = useState("2");
    const [c3, setC3] = useState("-1");
    const [d3, setD3] = useState("1");
    const [result3, setResult3] = useState("2");

    const [a4, setA4] = useState("1");
    const [b4, setB4] = useState("1");
    const [c4, setC4] = useState("1");
    const [d4, setD4] = useState("2");
    const [result4, setResult4] = useState("6");

    const [A, setA] = useState("");
    const [B, setB] = useState("");
    const [C, setC] = useState("");
    const [D, setD] = useState("");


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
    
    const matrix4 = (
    a1: string, b1: string, c1: string, d1: string,
    a2: string, b2: string, c2: string, d2: string,
    a3: string, b3: string, c3: string, d3: string,
    a4: string, b4: string, c4: string, d4: string
) => {
    return (
        Number(a1) * matrix3 (b2, c2, d2, b3, c3, d3, b4, c4, d4)
        - Number(b1) * matrix3 (a2, c2, d2, a3, c3, d3, a4, c4, d4)
        + Number(c1) * matrix3 (a2, b2, d2, a3, b3, d3, a4, b4, d4)
        - Number(d1) * matrix3 (a2, b2, c2, a3, b3, c3, a4, b4, c4)
    );
}

    const decide = () => {


        const GLo = matrix4(
            a1, b1, c1, d1,
            a2, b2, c2, d2,
            a3, b3, c3, d3,
            a4, b4, c4, d4
        );


        const Ox = matrix4(
            result1, b1, c1, d1,
            result2, b2, c2, d2,
            result3, b3, c3, d3,
            result4, b4, c4, d4
        );


        const Oy = matrix4(
            a1, result1, c1, d1,
            a2, result2, c2, d2,
            a3, result3, c3, d3,
            a4, result4, c4, d4
        );

   
        const Oz = matrix4(
            a1, b1, result1, d1,
            a2, b2, result2, d2,
            a3, b3, result3, d3,
            a4, b4, result4, d4
        );

     
        const Ow = matrix4(
            a1, b1, c1, result1,
            a2, b2, c2, result2,
            a3, b3, c3, result3,
            a4, b4, c4, result4
        );

        if (GLo === 0) {
            setA("Нет единственного решения");
            setB("Нет единственного решения");
            setC("Нет единственного решения");
            setD("Нет единственного решения");
            return;
        }

        setA(String(Ox / GLo));
        setB(String(Oy / GLo));
        setC(String(Oz / GLo));
        setD(String(Ow / GLo));
    }

    return (
        <div>
            <h1>Матрица 4x4</h1>

            <div>
                <input className="matrix-input" type="text" value={a1} onChange={(e) => setA1(e.target.value)} /> 
                <input className="matrix-input" type="text" value={b1} onChange={(e) => setB1(e.target.value)} /> 
                <input className="matrix-input" type="text" value={c1} onChange={(e) => setC1(e.target.value)} />
                <input className="matrix-input" type="text" value={d1} onChange={(e) => setD1(e.target.value)} />
                <input className="matrix-input" type="text" value={result1} onChange={(e) => setResult1(e.target.value)} />
            </div>

            <div>
                <input className="matrix-input" type="text" value={a2} onChange={(e) => setA2(e.target.value)} />
                <input className="matrix-input" type="text" value={b2} onChange={(e) => setB2(e.target.value)} />
                <input className="matrix-input" type="text" value={c2} onChange={(e) => setC2(e.target.value)} />
                <input className="matrix-input" type="text" value={d2} onChange={(e) => setD2(e.target.value)} />
                <input className="matrix-input" type="text" value={result2} onChange={(e) => setResult2(e.target.value)} />
            </div>

            <div>
                <input className="matrix-input" type="text" value={a3} onChange={(e) => setA3(e.target.value)} />
                <input className="matrix-input" type="text" value={b3} onChange={(e) => setB3(e.target.value)} />
                <input className="matrix-input" type="text" value={c3} onChange={(e) => setC3(e.target.value)} />
                <input className="matrix-input" type="text" value={d3} onChange={(e) => setD3(e.target.value)} />
                <input className="matrix-input" type="text" value={result3} onChange={(e) => setResult3(e.target.value)} />
            </div>

            <div>
                <input className="matrix-input" type="text" value={a4} onChange={(e) => setA4(e.target.value)} />
                <input className="matrix-input" type="text" value={b4} onChange={(e) => setB4(e.target.value)} />
                <input className="matrix-input" type="text" value={c4} onChange={(e) => setC4(e.target.value)} />
                <input className="matrix-input" type="text" value={d4} onChange={(e) => setD4(e.target.value)} />
                <input className="matrix-input" type="text" value={result4} onChange={(e) => setResult4(e.target.value)} />
            </div>

            <div>
                <button className="btn" onClick={decide}>
                    Решить
                </button>
            </div>

            <div>
                <p>A: {A}</p>
                <p>B: {B}</p>
                <p>C: {C}</p>
                <p>D: {D}</p>
            </div>
        </div>
    );
}

export default Mat4;