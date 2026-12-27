
let choice = prompt(
    "Welcome to MathSpark!\n\n" +
    "1. Forward Counting\n" +
    "2. Backward Counting\n" +
    "3. Even Numbers\n" +
    "4. Odd Numbers\n" +
    "5. Multiplication Table"
);

let start = Number(prompt("Where to start?"));
let end = Number(prompt("Where to end?"));

let result = "";
let heading = "";
let description = "";

choice = (choice || "").trim().toLowerCase();

function showResult() {
    document.write(`
        <div class="symbols">
            <span class="icon tl">+ ✦ <br> ○ ÷</span>
            <span class="icon tr">○ ✦</span>
            <span class="icon bl">✦ ○</span>
            <span class="icon br">× ÷ <br> - +</span>
        </div>

        <div class="content">
            <h1>MathSpark ✨</h1>
            <p>Make Mathematics Fun and Easy!</p>
        </div>

        <div class="card">
            <div class="card-text">${heading}</div>
            <div class="card-num">${description}</div>
            <div class="numbers-list">${result}</div>
            <div class="card-footer">
                Keep Learning and Enjoy Mathematics!
            </div>
        </div>

        <div class="btn">
            <button class="try" onclick="location.reload()">
                🔄 Try Again
            </button>
        </div>
    `);
}

function showError() {
    document.write(`
        <div class="content">
            <h1>MathSpark ✨</h1>
            <p>Make Mathematics Fun and Easy!</p>
        </div>

        <div class="card error-card">
            <div class="error-emoji">😕</div>
            <h2 class="error-title">Invalid Selection!</h2>
            <div class="error-msg">
                Please enter a valid option and correct numbers.
            </div>
            <div class="error-hint">
                Choose a number between 1 and 5.
            </div>
        </div>

        <div class="btn">
            <button class="try" onclick="location.reload()">
                🔄 Try Again
            </button>
        </div>
    `);
}

if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    !choice
) {
    showError();
}
else {
    switch (choice) {

        case "1":
        case "forward":
        case "forward counting":

            heading = "Forward Counting";
            description = "Counting from " + start + " to " + end;

            if (start > end) {
                showError();
                break;
            }

            for (let i = start; i <= end; i++) {
                result += `<span class="num">${i}</span>`;
            }

            showResult();
            break;

        case "2":
        case "backward":
        case "backward counting":

            heading = "Backward Counting";
            description = "Counting from " + end + " to " + start;

            if (start > end) {
                showError();
                break;
            }

            for (let i = end; i >= start; i--) {
                result += `<span class="num">${i}</span>`;
            }

            showResult();
            break;

        case "3":
        case "even":
        case "even numbers":

            heading = "Even Numbers";
            description = "Even numbers between " + start + " and " + end;

            if (start > end) {
                showError();
                break;
            }

            for (let i = start; i <= end; i++) {
                if (i % 2 === 0) {
                    result += `<span class="num">${i}</span>`;
                }
            }

            showResult();
            break;

        case "4":
        case "odd":
        case "odd numbers":

            heading = "Odd Numbers";
            description = "Odd numbers between " + start + " and " + end;

            if (start > end) {
                showError();
                break;
            }

            for (let i = start; i <= end; i++) {
                if (i % 2 !== 0) {
                    result += `<span class="num">${i}</span>`;
                }
            }

            showResult();
            break;

        case "5":
        case "table":
        case "multiplication":
        case "multiplication table":

            heading = "Multiplication Table";
            description = "Table of " + start;

            if (end < 1 || end > 100) {
                showError();
                break;
            }

            for (let i = 1; i <= end; i++) {
                result += `
                    <span class="num table-row">
                        ${start} × ${i} = ${start * i}
                    </span>
                `;
            }

            showResult();
            break;

        default:
            showError();
    }
}