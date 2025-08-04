/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
console.log(area / 2);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 40000) {
    console.log("laptop");
} else if (money >= 10000) {
    console.log("cycle");
} else {
    console.log("chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for (var num= 1; num<=lastDay; num++) {
    if (num% 3 == 0) {
        console.log(num + "-medicine");
    } else {
        console.log(num + "-rest");
    }
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (
    fileName.startsWith("#")         
) {
    console.log("Store");
} 
else if(
    fileName.endsWith(".pdf")
) {
    console.log("Store");
}
else if(
    fileName.endsWith(".docx")
){
    console.log("Store")
}
else{
    console.log("Delete")
}


/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here
var mailaddress =
    student.name +
    student.roll +
    "." +
    student.department +
    "@ph.ac.bd";
console.log(mailaddress);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var Salary = startingSalary;
for (var i = 1; i <= experience; i++) {
    Salary = Salary + (Salary * 0.05);
}
console.log(Salary.toFixed(2));