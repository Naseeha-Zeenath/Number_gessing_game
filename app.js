let count = 1;
let maxCount = 5;

function submitBtn() {
    let gessNum = 5;
    let txtInput = document.getElementById("guessInput").value;
    console.log(txtInput);

    if (maxCount < count) {
        return;

    }


    if (txtInput == gessNum) {
        Swal.fire({
            title: "Correct answer!",
            icon: "success",
            draggable: true
        });
        return;



    } else if (txtInput <= gessNum) {
        if ((maxCount - count) != 0) {
            Swal.fire({
                icon: "error",
                title: "Wrong",
                text: "Guessed number is less than the correct answer! Try again. You have " + parseInt(maxCount - count) + " attempts left.",
            });
        } else {
            Swal.fire({
                icon: "info",
                title: "Wrong ",
                text: "Your number of attempts has exceeded. The correct answer is " + gessNum,
            });
        }



    } else {
        if ((maxCount - count) != 0) {
            Swal.fire({
                icon: "error",
                title: "Wrong",
                text: "Guessed number is more than the correct answer! Try again. You have " + parseInt(maxCount - count) + " attempt left.",
            });
        } else {
            Swal.fire({
                icon: "info",
                title: "Wrong Answer",
                text: "Your number of attempts has exceeded. The correct answer is " + gessNum,
            });
        }
    }
    ++count;

}
