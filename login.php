<script>
function register() {
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("emailPhone").value.trim();
    let pwd = document.getElementById("password").value.trim();
    let err = document.getElementById("error");

    err.textContent = "";

    if (fname === "" || lname === "" || email === "" || pwd === "") {
        err.textContent = "All fields are required";
        return;
    }

    let anuragEmailRegex = /^[a-zA-Z0-9._%+-]+@anurag\.ac\.in$/;
    if (!anuragEmailRegex.test(email)) {
        err.textContent = "Use your official email ID (@anurag.ac.in)";
        return;
    }

    if (!/^[a-zA-Z0-9@]{8,}$/.test(pwd)) {
        err.textContent = "Password must be at least 8 characters long and contain only letters, digits, and '@'";
        return;
    }

    // 🔗 Send data to XAMPP (register.php)
    let data = new FormData();
    data.append("fname", fname);
    data.append("lname", lname);
    data.append("email", email);
    data.append("password", pwd);

    fetch("register.php", {
        method: "POST",
        body: data
    })
    .then(res => res.text())
    .then(response => {
        if (response === "success") {
            alert("✅ Registration Successful! Please Login");
            window.location.href = "login.html";
        } else {
            err.textContent = response;
        }
    })
    .catch(() => {
        err.textContent = "Server error. Try again later.";
    });
}
</script>
