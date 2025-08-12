document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from submitting

    // Get form values
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var department = document.getElementById("department").value.trim();
    var year = document.getElementById("year").value.trim();
    var project = document.getElementById("project").value.trim();

    // Check for empty fields
    if (!name || !email || !department || !year || !project) {
        alert("All fields must be filled!");
        return;
    }

    // Simple email validation
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // All validations passed
    alert("Registration Successful");
});
