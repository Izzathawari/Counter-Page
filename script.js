let countEl = document.getElementById("count-el")
let saveEL = document.getElementById("save-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
    console.log("Pushed + " + count)

}

function save() {

    let countStr = count + " - " //Track past increment
    saveEL.textContent += countStr
    count = 0
    countEl.textContent = 0

}