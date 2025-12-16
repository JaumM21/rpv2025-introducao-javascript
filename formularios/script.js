const FormLogin = document.getElementById('form-login');
const usernameInput = document.getElementById('#username');
const passwordInput = document.getElementById('#password');

function validateInfos(username, password) {
    if (username.length > 6 && password.length > 8) returnalert('Validado com sucesso!')

    return alert('Username ou password inválidos!')        
}
console.log('form-login', FormLogin);
FormLogin.addEventListener('submit',(event) => {
    event.preventDefault();
    validateInfos(usernameInput.value, passwordInput.value);
    //Validações de usuários
    //1. username > 6 caracteres
    //2. password > 8 caracteres
    // capturar os valores pelos IDs dos inputs
    // realizar as validações
})