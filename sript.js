
var students = [
    { name: "Shams", marks: 85 },
    { name: "Hamid", marks: 72 },
    { name: "Ahmed", marks: 60 },
    { name: "Hammad", marks: 45 }
];


function generateRollNumbers() {
    for (var i = 0; i < students.length; i++) {
        students[i].rollNo = i + 1; // Assign roll number
    }
}


function calculateGrade(marks) {
    if (marks >= 80) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}


function verifyStudent(rollNo) {
    for (var i = 0; i < students.length; i++) {
        if (students[i].rollNo === rollNo) {
            return students[i];
        }
    }
    return null;
}


generateRollNumbers();


console.log("=== Student List ===");
for (var i = 0; i < students.length; i++) {
    console.log(
        "Roll No: " + students[i].rollNo +
        " | Name: " + students[i].name +
        " | Marks: " + students[i].marks +
        " | Grade: " + calculateGrade(students[i].marks)
    );
}


var inputRoll = Number(prompt("Enter Roll Number to Verify:"));


var student = verifyStudent(inputRoll);


if (student !== null) {
    alert(
        "Student Found!\n" +
        "Name: " + student.name +
        "\nMarks: " + student.marks +
        "\nGrade: " + calculateGrade(student.marks)
    );
} else {
    alert("Student Not Found!");
}