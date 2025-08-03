


const form = document.getElementById('myForm');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputs = form.querySelectorAll('.input');
    const errors = form.querySelectorAll('.error');

    let isValid = true;

    inputs.forEach((input, index) => {
      const error = errors[index];

      if(input.value.trim() === '') {
        error.style.display = 'block'; 
        input.style.borderColor = 'red'; 
        isValid = false;
      } else {
        error.style.display = 'none'; 
        input.style.borderColor = ''; 
      }

      if(input.type === 'email' && input.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(input.value)) {
          error.textContent = 'Looks like this is not an email.';
          error.style.display = 'block';
          input.style.borderColor = 'red';
          isValid = false;
        }
      }
    });

    if(isValid) {
      form.submit(); 
    }
  });