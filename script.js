function updateClock() {
let ntime = new Date()
let indt = ntime.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })
let mant = ntime.toLocaleTimeString("en-GB", { timeZone: "Europe/London" })
let newyorkt = ntime.toLocaleTimeString("en-US", { timeZone: "America/New_York" })
let aust = ntime.toLocaleTimeString("en-AU", { timeZone: "Australia/Sydney" })
let UAEt = ntime.toLocaleTimeString("en-US", { timeZone: "Asia/Dubai" })
let EYGt = ntime.toLocaleTimeString("en-US", { timeZone: "Africa/Cairo" })
let CHt = ntime.toLocaleTimeString("en-US", { timeZone: "Asia/Shanghai" })
let CANt = ntime.toLocaleTimeString("en-US", { timeZone: "America/Toronto" })
document.getElementById("IND").innerText = "India: " + indt
document.getElementById("MAN").innerText = "Manchester: " + mant
document.getElementById("NY").innerText = "New York: " + newyorkt
document.getElementById("Aus").innerText = "Sydney: " + aust
document.getElementById("UAE").innerText = "United Arab Emirates: " + UAEt
document.getElementById("EYG").innerText = "Egypt: " + EYGt
document.getElementById("CH").innerText = "China: " + CHt
document.getElementById("CAN").innerText = "Canada: " + CANt
}
setInterval(updateClock, 1000)