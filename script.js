
$(document).ready(function(){

    function validate() {
        let valid = true;

  
        if ($("#name").val().trim() === "") {
            $("#nameError").text("Pole wymagane");
            valid = false;
        } else {
            $("#nameError").text("");
        }

  
        let email = $("#email").val();
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (email === "") {
            $("#emailError").text("Pole wymagane");
            valid = false;
        } else if (!emailPattern.test(email)) {
            $("#emailError").text("Nieprawidłowy email");
            valid = false;
        } else {
            $("#emailError").text("");
        }

    
        let password = $("#password").val();
        if (password === "") {
            $("#passwordError").text("Pole wymagane");
            valid = false;
        } else if (password.length < 6) {
            $("#passwordError").text("Min. 6 znaków");
            valid = false;
        } else {
            $("#passwordError").text("");
        }

        let confirmPassword = $("#confirmPassword").val();
        if (confirmPassword === "") {
            $("#confirmError").text("Pole wymagane");
            valid = false;
        } else if (confirmPassword !== password) {
            $("#confirmError").text("Hasła nie są zgodne");
            valid = false;
        } else {
            $("#confirmError").text("");
        }

        $("#submitBtn").prop("disabled", !valid);
    }

    $("input").on("keyup", validate);

});
