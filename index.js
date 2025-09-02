let  students=[
    {name: "A",marks: 85},
    {name: "B",marks: 42},
    {name: "C",marks: 73},
    {name: "D",marks: 55},

];
let updatestudents= students.map(student=>{

    let grade;
    if(students.marks>=80){
        grade="A";
    }
    else if(students.marks>=60){
        grade="B";
    }
    else if(students.marks>=40){
        grade="C";
    }else{
        grade="F";
    }



 return{students:{name: "A",marks: 85},grade};
});
console.log(updatestudents);
