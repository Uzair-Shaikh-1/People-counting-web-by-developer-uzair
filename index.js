// document.getElementById("count-el").innerText = 5


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

console.log(countEl)

let count = 0
function increment() {
    count += 1
    countEl.textContent = count
}


function save() {
    let count2 = count + " - "
    console.log(count)
    saveEl.textContent += count2
    countEl.textContent = 0
    count = 0
}


let myPoints = 3

function addPoints3() {
    myPoints = myPoints + 3
}
addPoints3()
addPoints3()
addPoints3()

function removalPoints() {
    myPoints = myPoints - 1
}
removalPoints()
removalPoints()


console.log(myPoints)