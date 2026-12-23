import { useState } from "react";

const Cows = () => {
  const [a, setA] = useState(Math.floor(Math.random() * 10));
  const [b, setB] = useState(Math.floor(Math.random() * 10));
  const [c, setC] = useState(Math.floor(Math.random() * 10));
  const [d, setD] = useState(Math.floor(Math.random() * 10));

  const [text, setText] = useState("");

  const [cows, setCows] = useState(0);
  const [bulls, setBulls] = useState(0);

  const [vvod1, setVvod1] = useState(0);
  const [vvod2, setVvod2] = useState(0);
  const [vvod3, setVvod3] = useState(0);
  const [vvod4, setVvod4] = useState(0);

  const addCowsBulls = (result: { cows: number; bulls: number }) => {
    setText("");
    let cowsLocal = result.cows;
    let bullsLocal = result.bulls;

    if (vvod1 === a) {
      bullsLocal++;
    } else {
      if (vvod1 === b) {
        cowsLocal++;
      }

      if (vvod1 === c) {
        cowsLocal++;
      }

      if (vvod1 === d) {
        cowsLocal++;
      }
    }

    if (vvod2 === b) {
      bullsLocal++;
    } else {
      if (vvod2 === a) {
        cowsLocal++;
      }

      if (vvod2 === c) {
        cowsLocal++;
      }

      if (vvod2 === d) {
        cowsLocal++;
      }
    }

    if (vvod3 === c) {
      bullsLocal++;
    } else {
      if (vvod3 === b) {
        cowsLocal++;
      }

      if (vvod3 === a) {
        cowsLocal++;
      }

      if (vvod3 === d) {
        cowsLocal++;
      }
    }

    if (vvod4 === d) {
      bullsLocal++;
    } else {
      if (vvod4 === b) {
        cowsLocal++;
      }

      if (vvod4 === c) {
        cowsLocal++;
      }

      if (vvod4 === a) {
        cowsLocal++;
      }
    }

    return {
      cows: cowsLocal,
      bulls: bullsLocal,
    };
  };

  const check = () => {
    let result = {
      cows: 0,
      bulls: 0,
    };

    result = addCowsBulls(result);

    setCows(result.cows);
    setBulls(result.bulls);

    if (result.bulls === 4) {
      setText("Вы победили!");
      setA(Math.floor(Math.random() * 10));
      setB(Math.floor(Math.random() * 10));
      setC(Math.floor(Math.random() * 10));
      setD(Math.floor(Math.random() * 10));
      setCows(0);
      setBulls(0);
    }
  };

  return (
    <div>
      <div>
        {a}
        {b}
        {c}
        {d}
      </div>
      <div>
        <input
          type="number"
          name="a"
          value={vvod1}
          onChange={(e) => setVvod1(Number(e.target.value))}
        />
        <input
          type="number"
          name="b"
          value={vvod2}
          onChange={(e) => setVvod2(Number(e.target.value))}
        />
        <input
          type="number"
          name="c"
          value={vvod3}
          onChange={(e) => setVvod3(Number(e.target.value))}
        />
        <input
          type="number"
          name="d"
          value={vvod4}
          onChange={(e) => setVvod4(Number(e.target.value))}
        />
        <button onClick={check}>Проверить</button>
      </div>
      <div>
        <div>{cows} Коров</div>
        <div>{bulls} Быков</div>
        <div>{text}</div>
      </div>
    </div>
  );
};

export default Cows;
