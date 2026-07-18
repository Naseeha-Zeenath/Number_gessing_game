let count = 1;
let  maxCount = 5; 

function submitBtn() {
    let gessNum = 5;
    let txtInput = document.getElementById("guessInput").value;
    console.log(txtInput);

    if(maxCount <=  count){
        return;

    }
    if (txtInput == gessNum) {
        Swal.fire({
            title: "Drag me!",
            icon: "success",
            draggable: true
        });
        return;
    } else if (txtInput <= gessNum) {
        Swal.fire({
            icon: "error",
            title: "Wrong",
            text: "Guessed number is less than the correct answer! Try again. You have "+parseInt(maxCount-count)+" attempts left.",
        });
    } else {
        Swal.fire({
            icon: "error",
            title: "Wrong",
            text: "Guessed number is more than the correct answer! Try again. You have "+parseInt(maxCount-count)+" attempt left.",
        });
    }
    ++count;

}
