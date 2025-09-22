const scriptURL = "https://script.google.com/macros/s/AKfycbzaUuXHUJU-Gyu5el5GrBnJKEDOND2GKVaymy-ow_S_QUj00VaAzUjUP-_AiPyCxKxq0Q/exec"

let form = document.getElementById("form_contact");

form.addEventListener("submit", (e) => {
    e.preventDefault()

    fetch(scriptURL , {
        method: "post",
        body: new FormData(form),
    }).then((response) => {
        setTimeout(() => {
            localStorage.removeItem("cart")
            window.location.reload()
        }, 500)
    })
    .catch((error) => console.error("error!" , error.message))
   
});