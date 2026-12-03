import { useState } from "react";

const Random = () => {
    const [rund] = useState(() => Math.round(Math.random() * 100));
    const [value, setValue] = useState("");
    const [res, setRes] = useState("");

    const compareNumbers = () => {
        if (value.trim() === "") {
            setRes("Сначала введите число");
            return;
        }

        const number = Number(value);

        if (number === rund) {
            setRes("Вы угадали число!");
        } else if (number < rund) {
            setRes("Загаданное число больше");
        } else {
            setRes("Загаданное число меньше");
        }
    };

    return (
        <div>
            <h1>Угадай число от 0 до 100</h1>

            <input
                type="number"
                placeholder="Введите число"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />

            <p>Вы ввели: {value}</p>
            <p>{res}</p>

            <button onClick={compareNumbers}>
                Угадай
            </button>
        </div>
    );
};

export default Random; 