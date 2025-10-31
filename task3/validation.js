//this is the rulebook;
// 1.each the form some new, custom rules.
// 2.Check all the fields against the rules before letting the user send the message.
$(function () {
  //"Hey plugin, I'm creating a new rule called 'strictPhone'."
  $.validator.addMethod(
    'strictPhone',
    function (value, element) {
      return this.optional(element) || /^[0-9]{10,}$/.test(value); //regex /*/ ^ shows start from beginning, 0-9 validates digit and 10, says "> ten numbers" on previous remark
    },
    'Enter a valid phone number (digits only, min 10)'
  );

  $.validator.addMethod(
    'strictEmail',
    function (value, element) {
      return this.optional(element) || /^[^\s@]+@[^\s@]+\.com$/.test(value);
      //[...]: Matches any single character inside the brackets.
      //When ^ is the first thing inside the [], it inverts the meaning. It now means "Match any character NOT in here."
      //\s: Matches any whitespace (a space, a tab, etc.).
      //So, [^\s@] means "any single character that is NOT a space and NOT an '@' symbol."
      //\. tells it, "No, I mean a literal dot."
    },
    'Enter a valid email with @ and .com'
  );

  //this is the main part. It says, "OK, let's use all these rules on our form (the one with id="contactForm")."
  $('#contactForm').validate({
    onkeyup: function (element) {
      $(element).valid();
    },

    rules: {
      fullName: { required: true, minlength: 3 },
      phone: { required: true, strictPhone: true },
      email: { required: true, strictEmail: true },

      message: { required: false, minlength: 10 },
    },

    messages: {
      fullName: {
        required: 'Full name is required',
        minlength: 'At least 3 characters',
      },
      phone: {
        required: 'Phone is required',
        strictPhone: 'Enter a valid phone number (digits only, min 10)',
      },
      email: {
        required: 'Email is required',
        strictEmail: 'Enter a valid email (must contain @ and end with .com)',
      },
      message: {
        minlength: 'At least 10 characters if you write a message',
      },
    },

    errorClass: 'is-invalid',
    validClass: 'is-valid',
    errorElement: 'div',
    errorPlacement: function (error, element) {
      error.addClass('invalid-feedback');
      element.after(error);
    },

    highlight: function (element) {
      $(element).addClass('is-invalid').removeClass('is-valid');
    },

    unhighlight: function (element) {
      $(element).removeClass('is-invalid').addClass('is-valid');
    },

    success: function (label) {
      label.remove();
    },

    submitHandler: function (form, e) {
      e.preventDefault();
      alert('Form is valid and ready to submit!');
    },
  });
});
