import { useState } from "react";
import "./Kal.scss";

export default function Kal() {
  //создаем компонент калькулятора
  const [first, setFirst] = useState(""); //создаем состояние для первого числа
  const [second, setSecond] = useState(""); //создаем состояние для второго числа
  const [Znak, setZnak] = useState(""); //создаем состояние для знака действия
  const [result, setResult] = useState(""); //создаем состояние для результата

  function calculate() {                                    //функция для вычисления результата в калькуляторе
    if (first === "") {
      setResult("Введите первое число");
      return;
    }

    if (second === "") {
      setResult("Введите второе число");
      return;
    }

    if (Znak === "") {
      setResult("Выберите действие");
      return;
    }

    const a = Number(first);
    const b = Number(second);
    let Otvet = 0;

    if (Znak === "+") {
      Otvet = a + b;
    } else if (Znak === "−") {
      Otvet = a - b;
    } else if (Znak === "×") {
      Otvet = a * b;
    } else if (Znak === "÷") {
      if (b === 0) {
        setResult("На ноль делить нельзя");
        return;
      }

      Otvet = a / b;
    }

    if (Number.isFinite(Otvet) === false) {                  //проверяем, является ли результат конечным числом, т.е. не бесконечным и тд
      setResult("Ошибка");
      return;
    }

    setResult(String(Number(Otvet.toPrecision(12))));          // устанавливаем результат в состояние, округляя его до 12 знаков после запятой
  }

  function clear() {                                             //функция для очистки полей калькулятора после нажатия кнопки AC
    setFirst("");
    setSecond("");
    setZnak("");
    setResult("");
  }

  return (                                      
    <div className="kal">
      <label>
        Первое число
        <input
          type="number"
          step="any"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />
      </label>

      <label>
        Второе число
        <input
          type="number"
          step="any"
          value={second}
          onChange={(event) => setSecond(event.target.value)}
        />
      </label>

      <div className="kal-buttons">
        <button type="button" onClick={() => setZnak("+")}>
          +
        </button>
        <button type="button" onClick={() => setZnak("−")}>
          −
        </button>
        <button type="button" onClick={() => setZnak("×")}>
          ×
        </button>
        <button type="button" onClick={() => setZnak("÷")}>
          ÷
        </button>
      </div>

      <p>Выбранный знак: {Znak}</p>

      <div className="kal-actions">
        <button type="button" onClick={calculate}>
          =
        </button>
        <button type="button" onClick={clear}>
          AC
        </button>
      </div>

      <p className="kal-result">Результат: {result}</p>
    </div>
  );
}
