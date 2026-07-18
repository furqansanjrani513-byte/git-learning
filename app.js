
// Task 1 greeting user

let userName= prompt("enter your userName");
let age = prompt("enter your age");

alert("welcome" +  userName + "!");

console.log("userName:" ,userName);
console.log("age:" ,age);



// TASK 2 STUDENT GRADE

let studentMarks =(70);

if (studentMarks >= 80) {
    console.log("Student grade: A");

} else if (studentMarks >= 70) {
    console.log("Student grade: B");

} else if (studentMarks >= 60) {
    console.log("Student grade: C");

} else  {
    console.log("  you are failed idiot ");
};


// TASK 3 PRINT EVEN NUMBERA

for (let i =2; i<=50; i+=2) {
    console.log(i);
}


// TASK 4 REVERSE COUNTING

let i = 10
while (i >= 1) {
    console.log(i);
    i--;
}

// TASK 5 array operations

let names = ["Ali", "Ahmed", "Sara", "Zainab"];

names.push("Fatima");

console.log(names);

names.shift();

console.log(names);

names.unshift("Usman");

console.log(names);

names.pop();

console.log(names);

// TASK 6 SLICE AND SPLICE

let numbers = [10,20,30,40,50,60];

let newNumbers = numbers.slice(1, 4);

console.log(newNumbers);

let numbers1= [10,20,30,40,50,60];

let splicedNumbers = numbers1.splice(2, 2);

console.log(splicedNumbers);


// TASK 7 OBJECTS

let student ={

    Name : "Furqan",

    Age : 16 ,

    City  : "karachi",
    
    Course : "Java script and python",

    
}

console.log(student.Name);
console.log(student.City);

// TASK 8 ARRAY OF OBJECT


let student = [

   { name: "Ali", marks: 89 },

   { name: "Sara", marks: 92 },

   { name: "Ahmed", marks: 65 },

   { name: "Zainab", marks: 50 },
];

student.forEach(function(student) {
    console.log("Name: " + student.name );
}
);

student.forEach(function(student) {
    console.log( student.name + " scored " + student.marks + " marks");
}
);




student.forEach(function(student) {
    if (student.marks >90) {
        console.log(student.name + " is a topper!");
    }
}
);


// SIR APPROVE IT 