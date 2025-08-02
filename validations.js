// ==== Referencias
const form = document.querySelector("form");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const userName = document.getElementById("user");
const password = document.getElementById("password");
const getStarted = document.getElementById("send");

// ==== funciones puras
function validateFullName(name) {
  // verifica que tenga al menos 2 palabras
  return name.trim().split(" ").length >= 2;
}

function validateEmail(address) {
  // regex básico para emails válidos
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(address);
}

function validateUserName(user) {
  // minimo 8 caracteres, solo letras y numeros
  const userRegex = /^[a-zA-Z0-9]{8,}$/; // expresión regular
  return userRegex.test(user);
}

function validatePassword(pass) {
  // minimo 8 caracteres, una mayúscula, un número y un simbolo
  const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return passRegex.test(pass);
}

// ==== mostrar mensaje de error
function showError(input, message) {
  const inputGroup = input.closest(".input-group"); // busca al contenedor padre
  const errorText = inputGroup.querySelector(".error");

  errorText.textContent = message;
  input.classList.add("error");
}

function clearError(input) {
  const inputGroup = input.closest(".input-group");
  const errorText = inputGroup.querySelector(".error");

  errorText.textContent = "";
  input.classList.remove("error");
}

// ==== submit del formulario
form.addEventListener("submit", (e) => {
  // previene el envio por defecto
  e.preventDefault();

  // obtener valores
  const nameValue = fullName.value;
  const emailValue = email.value;
  const userValue = userName.value;
  const passValue = password.value;

  let valid = true;

  // validar nombre
  if (!validateFullName(nameValue)) {
    showError(fullName, "Por favor, escribe tú nombre completo.");
    valid = false;
  } else {
    clearError(fullName);
  }

  // validar email
  if (!validateEmail(emailValue)) {
    showError(email, "Introduce un email válido");
    valid = false;
  } else {
    clearError(email);
  }

  // validar nombre usuario
  if (!validateUserName(userValue)) {
    showError(userName, "El usuario debe tener mínimo 8 caracteres");
    valid = false;
  } else {
    clearError(userName);
  }

  // validar contraseña
  if (!validatePassword(passValue)) {
    showError(
      password,
      "La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un símbolo."
    );
    valid = false;
  } else {
    clearError(password);
  }

  // si todo es valido, confirmamos con un mensaje
  if (valid) {
    alert("Formulario enviado con éxito ✅");
    form.reset(); // limpiar campos
  }
});
