const input = document.getElementById('Input');
const button = document.getElementById('Button');
const image = document.getElementById('Image');

const apikey = " https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";

function generateQR() {
    const inputValue = input.value.trim();

    if (inputValue !== "") {
        setTimeout(() => {
            image.src = `${apikey}data=${encodeURIComponent(inputValue)}&size=200x200`;
            image.style.display = "block";
        }, 100);
    } else {
        alert("Please enter a value to generate QR code.");
    }
}


button.addEventListener('click', generateQR);


input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        generateQR();
    }
});