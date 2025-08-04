/** Problem -01 ( Divide the Asset ) */
var area = 15;
//write your code here
var result = area / 2;
console.log(result);

// -------------------------------------------

/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here
if(money >=25000){
    console.log('Laptop');
}
else if(money >=10000){
    console.log('Cycle');
}
else{
    console.log('Chocolate');
}

// --------------------------------------------

/** Problem -03 ( Medicine Planner ) */
var lastDay = 4 ;
//write your code here
for(var i = 1; i <=lastDay;i++){
    if(i%3==0){
        console.log(i +" "+"-"+" "+"medicine");
    }
    else{
        console.log(i+" "+"-"+" "+"rest");
    }
}

// ---------------------------------------------

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.pdf";
//write your code here
if(fileName.endsWith('.pdf')){
    console.log('Store');
}
else if(fileName.endsWith('.docx')){
    console.log('Store');
}
else if(fileName.startsWith('#')){
    console.log('Store')
}
else{
    console.log('Delete');
}

// ------------------------------------------------

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99 ,department: "eee" };
//write your code here
console.log(student.name+student.roll +"."+student.department+"@ph.ac.bd");

// ------------------------------------------------

/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
var currentSalary = startingSalary;
for(var year = 1;year<=experience;year++){

    currentSalary+=currentSalary*.05;

}
console.log(currentSalary.toFixed(2));