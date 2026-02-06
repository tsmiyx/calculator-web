const container = document.querySelector(".container");

document.querySelector(".register-btn").onclick = () =>{
    container.classList.add("active");
}

document.querySelector(".login-btn").onclick = () =>{
    container.classList.remove("active");
}

