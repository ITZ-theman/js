var name = prompt("Enter name").trim();
var age = prompt("Enter age").trim();
var gender = prompt("Enter gender").trim();
if (gender == "man") {
  var armiya = prompt("armiyaga borganmisiz?").trim();
} else {
  console.log("Raxmat");
}
if (armiya == "ha") {
  console.log("Armiyaga borishingiz shart emas");
} else {
  console.log("Armiyaga boring");
}
