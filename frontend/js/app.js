// Backend API

const API_URL = "http://localhost:5000/api/students";


// Store all students for search/filter

let allStudents = [];



// Dynamic Major -> Course Assignment

const courses = {

    "Computer Science": [
        "Web Development",
        "Data Structures",
        "Database Systems"
    ],

    "Information Technology": [
        "Networking",
        "Cloud Computing",
        "System Administration"
    ],

    "Cybersecurity": [
        "Ethical Hacking",
        "Secure Software Development",
        "Digital Forensics"
    ],

    "Data Science": [
        "Data Analytics",
        "Machine Learning",
        "Statistics"
    ],

    "Software Engineering": [
        "Software Design",
        "Testing",
        "Agile Development"
    ]

};




// Track if updating

let currentStudentId = null;





// Load students when page opens

document.addEventListener("DOMContentLoaded", () => {

    loadStudents();

});







// Dynamic Major -> Course Dropdown

document
.getElementById("major")
.addEventListener("change", function(){


    const selectedMajor = this.value;


    const courseDropdown =
    document.getElementById("course");



    courseDropdown.innerHTML =
    "<option value=''>Select Course</option>";



    if(courses[selectedMajor]){


        courses[selectedMajor].forEach(course => {


            const option =
            document.createElement("option");


            option.value = course;


            option.textContent = course;


            courseDropdown.appendChild(option);


        });


    }


});









// Add / Update Student Form

document
.getElementById("studentForm")
.addEventListener("submit", async function(e){


    e.preventDefault();



    const name =
    document.getElementById("name").value.trim();



    const major =
    document.getElementById("major").value;



    const course =
    document.getElementById("course").value;



    const marks =
    Number(document.getElementById("marks").value);





    // Frontend Validation


    if(name === ""){

        alert("Student name is required");

        return;

    }



    if(!/^[a-zA-Z\s]+$/.test(name)){

        alert("Student name cannot contain numbers or symbols");

        return;

    }



    if(major === ""){

        alert("Please select a major");

        return;

    }



    if(course === ""){

        alert("Please select a course");

        return;

    }



    if(isNaN(marks)){

        alert("Marks must be a number");

        return;

    }



    if(marks < 0 || marks > 100){

        alert("Marks must be between 0 and 100");

        return;

    }







    const student = {

        name:name,

        major:major,

        course:course,

        marks:marks

    };






    try{


        let url = API_URL;


        let method = "POST";




        // If editing, use PUT

        if(currentStudentId){


            url = `${API_URL}/${currentStudentId}`;


            method = "PUT";


        }







        const response = await fetch(url,{


            method:method,


            headers:{


                "Content-Type":"application/json"


            },


            body:JSON.stringify(student)


        });







        const data = await response.json();






        if(response.ok){



            alert(
                currentStudentId
                ? "Student updated successfully!"
                : "Student added successfully!"
            );



            document
            .getElementById("studentForm")
            .reset();




            document
            .getElementById("course")
            .innerHTML =
            "<option value=''>Select Course</option>";




            currentStudentId = null;




            document
            .querySelector("#studentForm button")
            .textContent = "Add Student";




            loadStudents();



        }


        else{


            alert(data.message);


        }




    }


    catch(error){


        console.log(error);


        alert("Server connection failed");


    }


});











// Get Students

async function loadStudents(){


    try{


        const response = await fetch(API_URL);



        allStudents = await response.json();




        // Display students in table

        displayStudents(allStudents);




        // Update dashboard statistics

        calculateStatistics(allStudents);



    }


    catch(error){


        console.log(error);


    }


}












// Calculate Class Statistics

function calculateStatistics(students){



    if(students.length === 0){

        document.getElementById("totalStudents").textContent = 0;

        document.getElementById("totalMarks").textContent = 0;

        document.getElementById("averageMarks").textContent = 0;

        document.getElementById("highestStudent").textContent = "None";

        document.getElementById("lowestStudent").textContent = "None";

        document.getElementById("passCount").textContent = 0;

        document.getElementById("failCount").textContent = 0;


        return;

    }






    // Total Students

    const totalStudents =
    students.length;





    // Total Marks

    const totalMarks =
    students.reduce(
        (sum, student)=> sum + student.marks,
        0
    );





    // Average Marks

    const averageMarks =
    (totalMarks / totalStudents).toFixed(2);






    // Highest Performing Student

    const highestStudent =
    students.reduce((max, student)=>{


        return student.marks > max.marks
        ? student
        : max;


    });







    // Lowest Performing Student

    const lowestStudent =
    students.reduce((min, student)=>{


        return student.marks < min.marks
        ? student
        : min;


    });







    // Passing Students

    const passCount =
    students.filter(student =>
        student.status === "Pass"
    ).length;






    // Failing Students

    const failCount =
    students.filter(student =>
        student.status === "Fail"
    ).length;

    // Grade Distribution

const gradeCount = {

    A:0,
    B:0,
    C:0,
    D:0,
    F:0

};



students.forEach(student=>{


    if(student.grade.startsWith("A")){

        gradeCount.A++;

    }

    else if(student.grade.startsWith("B")){

        gradeCount.B++;

    }

    else if(student.grade.startsWith("C")){

        gradeCount.C++;

    }

    else if(student.grade.startsWith("D")){

        gradeCount.D++;

    }

    else if(student.grade === "F"){

        gradeCount.F++;

    }


});



const gradeDistribution =

`
A: ${gradeCount.A}

B: ${gradeCount.B}

C: ${gradeCount.C}

D: ${gradeCount.D}

F: ${gradeCount.F}
`;






    // Update Dashboard Cards


    document.getElementById("totalStudents").textContent =
    totalStudents;



    document.getElementById("totalMarks").textContent =
    totalMarks;



    document.getElementById("averageMarks").textContent =
    averageMarks;



    document.getElementById("highestStudent").textContent =
    `${highestStudent.name} (${highestStudent.marks})`;



    document.getElementById("lowestStudent").textContent =
    `${lowestStudent.name} (${lowestStudent.marks})`;



    document.getElementById("passCount").textContent =
    passCount;



    document.getElementById("failCount").textContent =
    failCount;
    document.getElementById("gradeDistribution").textContent =gradeDistribution;


}












// Display Students Table

function displayStudents(students){

    const table =
    document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        let gradeClass = "";

        if(student.grade.startsWith("A")){

            gradeClass = "grade-a";

        }

        else if(student.grade.startsWith("B")){

            gradeClass = "grade-b";

        }

        else if(student.grade.startsWith("C")){

            gradeClass = "grade-c";

        }

        else if(student.grade.startsWith("D")){

            gradeClass = "grade-d";

        }

        else{

            gradeClass = "grade-f";

        }


        let statusClass =
        student.status === "Pass"
        ? "pass-badge"
        : "fail-badge";


        // Format Dates

        const createdDate =
        new Date(student.createdAt).toLocaleDateString();

        const updatedDate =
        new Date(student.updatedAt).toLocaleDateString();


        const row = `

        <tr>

            <td>${student.name}</td>

            <td>${student.major}</td>

            <td>${student.course}</td>

            <td>${student.marks}</td>

            <td>

                <span class="grade-badge ${gradeClass}">

                    ${student.grade}

                </span>

            </td>

            <td>${student.meaning}</td>

            <td>

                <span class="${statusClass}">

                    ${student.status}

                </span>

            </td>

            <td>${createdDate}</td>

            <td>${updatedDate}</td>

            <td>

                <button onclick="editStudent('${student._id}')">

                    ✏️ Edit

                </button>

                <button onclick="deleteStudent('${student._id}')">

                    🗑️ Delete

                </button>

            </td>

        </tr>

        `;

        table.innerHTML += row;

    });

}












// Search Student By Name

document
.getElementById("searchInput")
.addEventListener("input", function(){


    const search =
    this.value.toLowerCase();



    const filteredStudents =
    allStudents.filter(student =>


        student.name
        .toLowerCase()
        .includes(search)


    );



    displayStudents(filteredStudents);



});











// Filter Students By Major

document
.getElementById("majorFilter")
.addEventListener("change", function(){


    const selectedMajor =
    this.value;




    if(selectedMajor === ""){


        displayStudents(allStudents);


        return;


    }






    const filteredStudents =

    allStudents.filter(student =>


        student.major === selectedMajor


    );




    displayStudents(filteredStudents);



});












// Edit Student

async function editStudent(id){


    const response =
    await fetch(`${API_URL}/${id}`);




    const student =
    await response.json();




    document.getElementById("name").value =
    student.name;



    document.getElementById("major").value =
    student.major;




    document
    .getElementById("major")
    .dispatchEvent(new Event("change"));




    document.getElementById("course").value =
    student.course;




    document.getElementById("marks").value =
    student.marks;




    currentStudentId = id;




    document
    .querySelector("#studentForm button")
    .textContent = "Update Student";



}












// Delete Student

async function deleteStudent(id){



    const confirmDelete =
    confirm("Are you sure you want to delete this student?");



    if(!confirmDelete){

        return;

    }





    await fetch(`${API_URL}/${id}`,{


        method:"DELETE"


    });




    loadStudents();



}

// Export Student Records to Excel (CSV)

document
.getElementById("exportBtn")
.addEventListener("click", exportCSV);

function exportCSV(){

    if(allStudents.length === 0){

        alert("There are no student records to export.");

        return;

    }

    // CSV Header
    let csv =
"Student Name,Major,Course,Marks,Grade,Performance Meaning,Pass/Fail\n";

    // Student Data
    allStudents.forEach(student => {

        csv +=
`${student.name},${student.major},${student.course},${student.marks},${student.grade},${student.meaning},${student.status}\n`;

    });

    // Create downloadable file
    const blob = new Blob([csv], { type: "text/csv" });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Student_Performance_Report.csv";

    link.click();

    window.URL.revokeObjectURL(url);

}