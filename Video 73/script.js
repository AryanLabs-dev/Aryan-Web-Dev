async function Aryan() {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(32)

                }, 1000);
         })
}
    document.querySelector('.HeyAryan').addEventListener('click', () => {
                alert('Welcome to AryanLabs')

}
)

function Change() {
            if      (document.body.style.backgroundColor === "black") {
                document.body.style.backgroundColor = "white";
                document.body.style.color = "black";
                console.log("hey...")

    }
            else {
                document.body.style.backgroundColor = "black";
                document.body.style.color = "white";
                console.log("Else")

    }
}
Change();
            (async function Hello() {
                let a = await Aryan()
                let b = await Aryan()
                console.log(a)
                console.log(b)
    }
    )()
let [h1, h2, ...ohh] = [7, 5, 2, 3, 4, 5, 4, 4, 2, 5, 5, 6]
        console.log(h1, h2, ...ohh)
function Ar() {
    let obj = {
        a: 34,
        b: 56,
        c: 100,
        d: 2324
    };

    let total = 0;
    for (let key in obj) {
        total += obj[key];
    }

    console.log(total); 
}

Ar();
