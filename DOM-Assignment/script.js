const studentForm = document.getElementById("studentForm"); // Get the form
const result = document.getElementById("result"); // Get the output area

// Listen for the form submission
studentForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the page from reloading

    // Get values from the input fields
    const firstName = document.getElementById("FirstName").value;
    const lastName = document.getElementById("LastName").value;
    const favoriteLanguage = document.getElementById("FavoriteProgrammingLanguage").value;

    // Create the output fields
    result.innerHTML = `
        <p><strong>First Name:</strong> <span id="outputFirstName"></span></p>
        <p><strong>Last Name:</strong> <span id="outputLastName"></span></p>
        <p><strong>Favorite Programming Language:</strong> <span id="outputLanguage"></span></p>
    `;

    // Display the entered information
    document.getElementById("outputFirstName").textContent = firstName;
    document.getElementById("outputLastName").textContent = lastName;
    document.getElementById("outputLanguage").textContent = favoriteLanguage;
});