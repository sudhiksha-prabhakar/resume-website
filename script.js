$(document).ready(function() {
  $("#contactForm").submit(function(e) {
    e.preventDefault();
    alert("Thank you for your message, Sudhiksha will get back to you soon!");
    $(this).trigger("reset");
  });
});
