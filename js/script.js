let marks = 98

if (marks >= 80 && marks <= 100) {
    console.log("You got an A+ grade.")
}
else if (marks >= 70 && marks < 80) {
    console.log("You got a A grade.")
}
else if (marks >= 60 && marks < 69) {
    console.log("You got a A- grade.")
}
else if (marks >= 50 && marks < 59) {
    console.log("You got a B grade.")
}
else if (marks >= 40 && marks < 49) {
    console.log("You got a C grade.")
}
else if (marks >= 33 && marks < 39) {
    console.log("You got a D grade.")
}
else if (marks >= 0 && marks < 32) {
    console.log("You got an F grade.")
}
else {
    console.log("You failed")
}

// 3 conditions

let locations = "Dhaka"
let salary = 50000
let jobs = ["Engineer", "Doctor", "Banker"]
if (locations === "Dhaka" && salary >= 40000 && jobs.includes("Engineer", "Doctor", "Banker")) {
    console.log("You are eligible for the job.")
}
else {
    console.log("You are not eligible for the job.")
}
