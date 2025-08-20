function admin_Validation() { 
    let name = document.getElementById("admin-name").value;
    let pass = document.getElementById("admin-pass").value;

    if (name === "admin" && pass === "1234") {
        // Redirect to panel.html
        window.location.href = "adminpanel/panel.html";
        return false;
    } else {
        alert("Invalid login");
        return false; // stay on the same page
    }
}

