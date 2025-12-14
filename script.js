function registerUser() {
  let fullName;

  do {
    fullName = prompt("Enter your username:");
    if (
      !fullName ||
      fullName
        .trim()
        .split(" ")
        .filter(word => word.length >= 2).length !== 2
    ) {
      alert("Full Name must be at least two words.");
    }
  } while (
    !fullName ||
    fullName
      .trim()
      .split(" ")
      .filter(word => word.length >= 2).length !== 2
  );

  let email;

  do {
    email = prompt("Enter your email:");
    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
    }
  } while (!email.includes("@") || !email.includes("."));

  let password;

  do {
    password = prompt(
      "Enter your password (minimum 6 characters, 1 uppercase, 1 number, 1 special character):"
    );
    if (
      !password ||
      password.length < 8 ||
      password[0] !== password[0].toUpperCase() ||
      !/\d/.test(password) ||
      !/[!@#$%^&*]/.test(password)
    ) {
      alert(
        "Password must at least be 6 characters long, include 1 uppercase letter, 1 number and 1 special character."
      );
    }
  } while (
    !password ||
    password.length < 8 ||
    password[0] !== password[0].toUpperCase() ||
    !/\d/.test(password) ||
    !/[!@#$%^&*]/.test(password)
  );

  let confirmPassword;

  do {
    confirmPassword = prompt("Confirm your password:");
    if (confirmPassword !== password) {
      alert("Passwords do not match. Try again.");
    }
  } while (confirmPassword !== password);

  let age;

  do {
    age = prompt("Enter your age:");
    if (isNaN(age) || age < 18) {
      alert("You must be 18 years or older.");
    }
  } while (isNaN(age) || age < 18);

  alert("Registration Successful!");
}

registerUser();