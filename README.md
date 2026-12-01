# MWAD-EXP-4
# Ex04 Simple Calculator - React Project
## Date:01-12-2026
## Name : PRADEEPA B
## Reg No : 212225040308

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
### index.html
```

<!DOCTYPE html>
<html>
<head>
    <title>React Simple Calculator</title>

    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <div id="root"></div>

    <script type="text/babel" src="Calculator.js"></script>

</body>
</html>

```
### calculator.js
```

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

```
### style.css
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #141e30, #243b55);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.calculator {
    width: 330px;
    background: white;
    padding: 25px;
    border-radius: 18px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #243b55;
}

.display {
    background: #eaf0f6;
    height: 70px;
    padding: 20px 12px;
    margin-bottom: 20px;
    text-align: right;
    font-size: 28px;
    font-weight: bold;
    border-radius: 10px;
    overflow-x: auto;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    height: 60px;
    border: none;
    border-radius: 10px;
    background: #dce5ef;
    color: #141e30;
    font-size: 22px;
    font-weight: bold;
    cursor: pointer;
}

button:hover {
    opacity: 0.8;
}

.operator {
    background: #2878d0;
    color: white;
}

.clear {
    background: #e74c3c;
    color: white;
}

@media(max-width: 400px) {
    .calculator {
        width: 90%;
    }
}

```


## OUTPUT
<img width="1762" height="875" alt="image" src="https://github.com/user-attachments/assets/438b0fb5-cc46-4d9b-8b43-6838b160a1c9" />


## RESULT
The program for developing a simple calculator in React.js is executed successfully.
