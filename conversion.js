let textEl = document.getElementById("text")

let buttonEl = document.getElementById("convert")

let gallonSp = document.getElementById("gallon")

let mtrSp = document.getElementById("meter")

let poundsSp = document.getElementById("pounds")

buttonEl.addEventListener("click", function(){
    length()
    volume()
    mass()
})

function volume(){
    let value = Number(textEl.value)    
    let ltrtogallon = value * 0.264172
    let gallontoltr = value * 3.78541
    gallonSp.textContent = `${value} liters = ${Math.round(ltrtogallon*100)/100} gallons  |  ${value} gallons = ${Math.round(gallontoltr*100)/100} liters`
}

function length(){
    let value = Number(textEl.value)    
    let mtrtofeet = value * 3.28084
    let feettomtr = value * 0.3048
    mtrSp.textContent = `${value} meters = ${Math.round(mtrtofeet*100)/100} feet  |  ${value} feet = ${Math.round(feettomtr*100)/100} meters`
}

function mass(){
    let value = Number(textEl.value)    
    let kgtolbs = value * 2.20462262
    let lbstokg = value * 0.45359237
    poundsSp.textContent = `${value} kilos = ${Math.round(kgtolbs*100)/100} pounds |  ${value} pounds = ${Math.round(lbstokg*100)/100}`
}
