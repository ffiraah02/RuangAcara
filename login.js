document.addEventListener('DOMContentLoaded', () => {
  const steps = {
    step1: document.getElementById('step-1'),
    step2: document.getElementById('step-2'),
    step3: document.getElementById('step-3'),
  };

  const buttons = {
    recruiter: document.getElementById('btn-recruiter'),
    seeker: document.getElementById('btn-seeker'),
    google: document.getElementById('btn-google'),
    facebook: document.getElementById('btn-facebook'),
    done: document.getElementById('btn-done'),
    back: document.querySelector('.back-link'),
  };

  const emailInput = document.getElementById('email-input');

  let currentStep = 1;

  function showStep(stepNumber) {
    currentStep = stepNumber;
    Object.values(steps).forEach((step, index) => {
      step.setAttribute('data-active', (index + 1) === stepNumber);
    });
  }

  buttons.recruiter.addEventListener('click', () => {
    showStep(2);
  });

  buttons.seeker.addEventListener('click', () => {
    showStep(2);
  });

  buttons.google.addEventListener('click', () => {
    showStep(3);
  });

  buttons.facebook.addEventListener('click', () => {
    showStep(3);
  });

  emailInput.addEventListener('input', (e) => {
    if (e.target.value.length > 0) {
      buttons.done.disabled = false;
      buttons.done.classList.add('active');
    } else {
      buttons.done.disabled = true;
      buttons.done.classList.remove('active');
    }
  });

  buttons.done.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  buttons.back.addEventListener('click', (e) => {
    if (currentStep > 1) {
      e.preventDefault();
      showStep(currentStep - 1);
    }
  });
});
