document.getElementById("feedbackForm").addEventListener("submit", function(event){
    event.preventDefault();

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    document.getElementById("successMessage").textContent =
        "Thank you, " + name + "! Your feedback for " + course + " has been submitted.";

    this.reset();  // clear form
});
