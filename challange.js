/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var Salary = startingSalary;
for (var i = 1; i <= experience; i++) {
    Salary = Salary + (Salary * 0.05);
}
console.log(Salary.toFixed(2));