let ratImages = ["mediummouse1.jpg", "mediummouse2.jpg", "mediummouse3.jpg"]

//finds the image
let image = document.querySelector("img")
//finds how many milliseconds its been since the start of medium mouse
let milliseconds = Math.floor(new Date()) - 1793513645484
//calculates how many days it has been SINCE those milliseconds
let days = Math.floor(milliseconds / 86400000)
//find what number the rat should be based on the days using a modulo
let ratNum = days % ratImages.length
//changes the rat image src
image.src = ratImages[ratNum]
//changes the name of the page
document.title = "day " +  (days + 1);

//changes the p to show how many days it has been since the start of medium mouse
let p = document.querySelector("p")
p.innerHTML = "Day " + (days + 1) + " of medium mouse"

//this code was written entirely by humans with no AI assistance(but with the help of a few rats and mice), less vibe, more code.
