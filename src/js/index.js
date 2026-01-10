//1 завдання
const line1 = "";
const line2 = "";
if (line1 && line2) {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}

//2 завдання
const numder1 = 5;
const numder2 = 7;
const sum = numder1 + numder2;
if (sum > 10) {
  console.log("Сума більша за 10");
} else {
  console.log("Сума менша або дорівнює 10");
}

//3 завдання
const line = "I love JavaScript";
if (line.includes("JavaScript")) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}

//4 завдання
const number = 11;
if (number > 10 && number < 20 ) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}

//5 завдання
const userName = "Artem";
const email = "artemoceret24@gmail.com";
const password = "a2r0t1e2m";
const isUserNameValid = userName.length >= 3
const isEmailValid = email.includes("@") && email.lastIndexOf(".") > email.indexOf("@")
const isPasswordValid = password.length > 6
if (isUserNameValid && isEmailValid && isPasswordValid) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}
