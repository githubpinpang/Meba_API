const form = document.getElementById("registerForm");

form.addEventListener("submit", async function(e) { 
    e.preventDefault(); // Prevent page reload

    const user = {
        // name: document.getElementById("name").value,
        Email: document.getElementById("Email").value,
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        document.getElementById("message").innerHTML =
            `<span style="color:green">${data.message}</span>`;

    } catch (error) {
        document.getElementById("message").innerHTML =
            `<span style="color:red">Server Error</span>`;
    }
});