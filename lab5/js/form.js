const API_URL = 'http://localhost:8000';

class UserCredentials {
  constructor(login, password, email, agreement) {
    this.login = login;
    this.password = password;
    this.email = email;
    this.agreement = agreement;
  }

  print() {
    console.group('%c=== Данные формы ===', 'font-weight: bold; color: #8b2e2e;');
    console.log(`Логин:     ${this.login}`);
    console.log(`Пароль:    ${'*'.repeat(this.password.length)}`);
    console.log(`Email:     ${this.email || '—'}`);
    console.log(`Согласие:  ${this.agreement ? 'да' : 'нет'}`);
    console.groupEnd();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const message = document.getElementById('form-message');
  const modal = document.getElementById('login-modal');

  const btnOpen = document.getElementById('open-login');
  const btnClose = document.getElementById('close-modal-btn');
  const overlay = document.getElementById('close-modal-overlay');

  const loginInput = document.getElementById('login');
  const passwordInput = document.getElementById('password');
  const emailInput = document.getElementById('email');
  const agreementInput = document.getElementById('agreement');

  const loginHint = document.getElementById('login-hint');
  const passwordHint = document.getElementById('password-hint');
  const emailHint = document.getElementById('email-hint');
  const agreementHint = document.getElementById('agreement-hint');

  const setFieldState = (input, hintEl, isValid, text) => {
    hintEl.textContent = text;
    if (isValid) {
      input.classList.remove('form__input--error');
      input.classList.add('form__input--valid');
      hintEl.classList.add('form__hint--valid');
    } else {
      input.classList.remove('form__input--valid');
      input.classList.add('form__input--error');
      hintEl.classList.remove('form__hint--valid');
    }
  };

  const validateLogin = () => {
    const val = loginInput.value.trim();
    if (!val) {
      setFieldState(loginInput, loginHint, false, 'Логин обязателен для заполнения.');
      return false;
    }
    if (val.length < 3) {
      setFieldState(loginInput, loginHint, false, 'Минимум 3 символа.');
      return false;
    }
    setFieldState(loginInput, loginHint, true, 'Отличный логин!');
    return true;
  };

  const validatePassword = () => {
    const val = passwordInput.value;
    if (!val) {
      setFieldState(passwordInput, passwordHint, false, 'Введите пароль.');
      return false;
    }
    if (val.length < 6) {
      setFieldState(passwordInput, passwordHint, false, 'Пароль должен содержать минимум 6 символов.');
      return false;
    }
    setFieldState(passwordInput, passwordHint, true, 'Надёжный пароль.');
    return true;
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) {
      emailInput.classList.remove('form__input--error', 'form__input--valid');
      emailHint.textContent = '';
      return true;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      setFieldState(emailInput, emailHint, false, 'Введите корректный Email (например, name@mail.ru).');
      return false;
    }
    setFieldState(emailInput, emailHint, true, 'Email корректен.');
    return true;
  };

  const validateAgreement = () => {
    if (!agreementInput.checked) {
      agreementHint.textContent = 'Необходимо подтвердить согласие.';
      return false;
    }
    agreementHint.textContent = '';
    return true;
  };

  loginInput.addEventListener('input', validateLogin);
  passwordInput.addEventListener('input', validatePassword);
  emailInput.addEventListener('input', validateEmail);
  agreementInput.addEventListener('change', validateAgreement);

  const openModal = () => modal.classList.add('modal--open');
  const closeModal = () => {
    modal.classList.remove('modal--open');
    form.reset();
    message.textContent = '';
    [loginInput, passwordInput, emailInput].forEach((el) => {
      el.classList.remove('form__input--error', 'form__input--valid');
    });
    [loginHint, passwordHint, emailHint, agreementHint].forEach((el) => {
      el.textContent = '';
    });
  };

  if (btnOpen) btnOpen.addEventListener('click', openModal);
  if (btnClose) btnClose.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('modal--open')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const isLoginValid = validateLogin();
      const isPasswordValid = validatePassword();
      const isEmailValid = validateEmail();
      const isAgreementValid = validateAgreement();

      if (!isLoginValid || !isPasswordValid || !isEmailValid || !isAgreementValid) {
        message.className = 'form__message form__message--error';
        message.textContent = 'Исправьте ошибки в форме перед отправкой.';
        return;
      }

      const credentials = new UserCredentials(
        loginInput.value.trim(),
        passwordInput.value,
        emailInput.value.trim(),
        agreementInput.checked
      );
      credentials.print();

      message.className = 'form__message';
      message.textContent = 'Отправка данных на сервер...';

      try {
        const response = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=UTF-8',
          },
          body: JSON.stringify(credentials),
        });

        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const result = await response.json();
        message.className = 'form__message form__message--success';
        message.textContent = result.message || 'Данные успешно отправлены!';

        setTimeout(closeModal, 1200);
      } catch (error) {
        console.error('Ошибка при отправке формы:', error);
        message.className = 'form__message form__message--error';
        message.textContent = 'Не удалось подключиться к серверу. Проверьте, запущен ли mock-json-server.';
      }
    });
  }
});
