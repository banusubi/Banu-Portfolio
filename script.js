document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();

      emailjs
        .send('service_2x2zpq2', 'template_qoraasd', {
          from_name: document.getElementById('name').value,
          reply_to: document.getElementById('email').value,
          message: document.getElementById('message').value,
        })
        .then(
          function () {
            alert('Message sent successfully!');
            document.getElementById('contactForm').reset();
          },
          function (error) {
            alert('Failed to send message. Check console.');
            console.error(error);
          }
        );
});
