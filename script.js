
var activity = prompt(
    "Choose your Math Magic activity:\n" +
    "1) Forward Counting\n" +
    "2) Backward Counting\n" +
    "3) Multiplication Table\n" +
    "4) Even Numbers\n" +
    "5) Odd Numbers"
);

if (activity !== null) {

    var start = prompt("Enter Starting Number:");

    if (start !== null) {

        var end = prompt("Enter Ending Number:");

        if (end !== null) {

            var first = Number(start);
            var last = Number(end);

            var result = [];
            var title = "";

            if (
                start.trim() === "" ||
                end.trim() === "" ||
                !["1", "2", "3", "4", "5"].includes(activity) ||
                !Number.isInteger(first) ||
                !Number.isInteger(last) ||
                first < 0 ||
                last < 0 ||
                first > 1000 ||
                last > 1000
            ) {

                title = "⚠️ Invalid Range!";
                result.push("Please refresh and try again.");

            }

            else if (activity === "1") {

                title = "Forward Counting";

                if (first <= last) {

                    for (var i = first; i <= last; i++) {
                        result.push(i);
                    }

                } else {
                    result.push("Invalid Range! Please try again.");
                }

            }

            else if (activity === "2") {

                title = "Backward Counting";

                if (first >= last) {

                    for (var i = first; i >= last; i--) {
                        result.push(i);
                    }

                } else {
                    result.push("Invalid Range! Please try again.");
                }

            }

            else if (activity === "3") {

                title = "Multiplication Table";

                for (var i = 1; i <= last; i++) {
                    result.push(
                        first + " × " + i + " = " + (first * i)
                    );
                }

            }

            else if (activity === "4") {

                title = "Even Numbers";

                if (first <= last) {

                    for (var i = first; i <= last; i++) {

                        if (i % 2 === 0) {
                            result.push(i);
                        }

                    }

                } else {
                    result.push("Invalid Range! Please try again.");
                }

            }

            else if (activity === "5") {

                title = "Odd Numbers";

                if (first <= last) {

                    for (var i = first; i <= last; i++) {

                        if (i % 2 !== 0) {
                            result.push(i);
                        }

                    }

                } else {
                    result.push("Invalid Range! Please try again.");
                }

            }

            document.getElementById("resultTitle").innerText = title;

            document.getElementById("result").innerText =
                result.join(" → ");

        }

    }

}
