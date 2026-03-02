let students=[
    { id:1, name:"Nguyễn Văn A",score :8.5 , gender:"Nam"},
    { id:2, name:"Trẩn Thị B",score :4.2 , gender:"Nữ"},
    { id:3, name:"  Lê Văn C",score :9.0 , gender:"Nam"},
    { id:4, name:"Phạm Thị D",score :5.5 , gender:"Nữ"},
    { id:5, name:"Hoàng Văn E",score :3.8 , gender:"Nam"},
]

let gender =students.filter(value => value.gender==="Nữ");
let famle= gender.sort((a,b) =>b.score-a.score);

console.log("",famle);

let passedStudents = students
    .filter(student => student.score >= 5.0) 
    .map(student => student.name);       

console.log(passedStudents);

function calculateAverageMaleScore(students) {
    let totalScore =0;
    let count=0;
    for (let i = 0; i < students.length; i++) {
        if(students[i].gender==="Nam"){
            totalScore=totalScore+students[i].score;
            count=count+ 1;
        }
        
    }
    let average =totalScore/count;
    return average;
}
 console.log("Điểm trung bình là:",average);
 


