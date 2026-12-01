
const { useState } = React;

function Calculator() {

    const [display, setDisplay] = useState("0");
    const [first, setFirst] = useState(null);
    const [operator, setOperator] = useState(null);
    const [reset, setReset] = useState(false);

    function handleClick(value) {

        if (value === "C") {
            setDisplay("0");
            setFirst(null);
            setOperator(null);
            setReset(false);
            return;
        }

        if (value === ".") {
            if (reset) {
                setDisplay("0.");
                setReset(false);
            } else if (!display.includes(".")) {
                setDisplay(display + ".");
            }
            return;
        }

        if ("0123456789".includes(value)) {
            if (reset || display === "Error") {
                setDisplay(value);
                setReset(false);
            } else {
                setDisplay(display === "0" ? value : display + value);
            }
            return;
        }

        if (value === "=") {
            if (operator && first !== null) {
                const a = first;
                const b = Number(display);

                let result;

                switch (operator) {
                    case "+":
                        result = a + b;
                        break;
                    case "-":
                        result = a - b;
                        break;
                    case "*":
                        result = a * b;
                        break;
                    case "/":
                        result = b === 0 ? null : a / b;
                        break;
                }

                setDisplay(
                    result === null
                        ? "Error"
                        : String(Number(result.toFixed(10)))
                );

                setFirst(null);
                setOperator(null);
                setReset(true);
            }
            return;
        }

        if (operator && first !== null && !reset) {
            let result;

            switch (operator) {
                case "+":
                    result = first + Number(display);
                    break;
                case "-":
                    result = first - Number(display);
                    break;
                case "*":
                    result = first * Number(display);
                    break;
                case "/":
                    result = Number(display) === 0
                        ? null : first / Number(display);
                    break;
            }

            if (result === null) {
                setDisplay("Error");
                setFirst(null);
                setOperator(null);
                setReset(true);
                return;
            }

            setFirst(result);
            setDisplay(String(Number(result.toFixed(10))));
        } else {
            setFirst(Number(display));
        }

        setOperator(value);
        setReset(true);
    }

    const buttons = [
        "C", "/", "*", "-",
        "7", "8", "9", "+",
        "4", "5", "6", "=",
        "1", "2", "3", "0",
        "."
    ];

    return (
        <div className="calculator">

            <h2>Simple Calculator</h2>

            <div className="display">
                {display}
            </div>

            <div className="buttons">

                {buttons.map((btn) => (
                    <button
                        key={btn}
                        onClick={() => handleClick(btn)}
                        className={
                            btn === "C"
                                ? "clear"
                                : ["+", "-", "*", "/", "="].includes(btn)
                                ? "operator"
                                : ""
                        }
                    >
                        {btn === "*" ? "×" :
                        btn === "/" ? "÷" : btn}
                    </button>
                ))}

            </div>

        </div>
    );
}

ReactDOM.createRoot(
    document.getElementById("root")
).render(<Calculator />);
