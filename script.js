
function addStudent() {
    document.getElementById('overlay').style.display = 'block'; 
    document.getElementById('popup').style.display = 'block';
}
function closePopup() {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('popup').style.display = 'none';
}
function saveStudent(event) {
    event.preventDefault();
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('popup').style.display = 'none';
    var name = document.getElementById('student-name').value;
    var stdid = document.getElementById('student-id').value;
    var depart = document.getElementById('student-department').value;
    var container = document.getElementById('container');
    var studentDiv = document.createElement('div');
    studentDiv.setAttribute('id', 'detail-container');
    studentDiv.innerHTML = `<h2>Student Details</h2>
    <p>Name: ${name}</p>
    <p>ID: ${stdid}</p>
    <p>Department: ${depart}</p>
    <button onclick="deleteStudent(event)">Delete Student</button>`;
    container.append(studentDiv);
}
function deleteStudent(event) {
    event.target.parentElement.remove();
}
    