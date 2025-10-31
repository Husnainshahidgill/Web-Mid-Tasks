$(function () {
  $.validator.addMethod(
    'strictPhone',
    function (value, element) {
      return this.optional(element) || /^[0-9]{10,}$/.test(value);
    },
    'Enter a valid phone number (digits only, min 10)'
  );

  $.validator.addMethod(
    'strictEmail',
    function (value, element) {
      return this.optional(element) || /^[^\s@]+@[^\s@]+\.com$/.test(value);
    },
    'Enter a valid email with @ and .com'
  );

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
