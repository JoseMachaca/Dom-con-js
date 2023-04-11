const btn = document.querySelector("[data-from-btn]");

const createTask = (evento)  => {
    evento.preventDefault()
    const input = document.querySelector("[data-form-input]");
    console.log(input.value);
};

console.log(btn);

// ARROW FUNCTIONS O FUNCIONES ANONIMAS 
btn.addEventListener("click", createTask);
