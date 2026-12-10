var a = prompt("Birinchi sonni kiriting:"));
var amal = prompt("Amalni kiriting (+ -):");
var b = prompt("Ikkinchi sonni kiriting:"));
var natija;

if (amal == "+") {
  natija = a + b;
} else if (amal == "-") {
  natija = a - b;
}

console.log("Natija: " + natija);