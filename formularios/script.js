const FormLogin = document.getElementById('form-login');
console.log('form-login', FormLogin);
FormLogin.addEventListener('submit',(event) => {
    event.preventDefault();

    //Validações de usuários
    //1. username > 6 caracteres
    //2. password > 8 caracteres
    // capturar os valores pelos IDs dos inputs
    // realizar as validações
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
})