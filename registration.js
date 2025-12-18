let students = JSON.parse(localStorage.getItem("students")) || [];


window.onload = () => {
    displayStudents();
};


document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("studentId").value;
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const grade = document.getElementById("grade").value;

    if (id) {
        
        const index = students.findIndex(s => s.id == id);
        students[index] = { id, name, age, grade };
    } else {
        
        const newStudent = {
            id: Date.now(),
            name,
            age,
            grade
        };
        students.push(newStudent);
    }

    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
    this.reset();
});


function displayStudents() {
    const tableBody = document.getElementById("studentTableBody");
    tableBody.innerHTML = "";

    students.forEach((student) => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editStudent(${student.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function editStudent(id) {
    const student = students.find(s => s.id == id);

    document.getElementById("studentId").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("age").value = student.age;
    document.getElementById("grade").value = student.grade;
}


function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}
