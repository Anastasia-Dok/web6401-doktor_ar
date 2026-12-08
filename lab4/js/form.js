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
  const form = document.getElementById('login-form'); /*ищет элемент с id="login-form"*/
  const message = document.getElementById('form-message'); /*ищет блок для вывода сообщений */

  
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const login = document.getElementById('login').value.trim(); /* удаляет лишние пробелы в начале и конце */
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value.trim();
    const agreement = document.getElementById('agreement').checked;

    message.className = 'form__message'; /* сбрасываем все классы сообщения*/
    message.textContent = '';

    if (!login) {
      
      message.textContent = 'Введите логин.';
      return;
    }
    if (!password) {
      
      message.textContent = 'Введите пароль.';
      return;
    }
    

    const credentials = new UserCredentials(login, password, email, agreement);
    credentials.print();

    
    message.textContent = `Добро пожаловать, ${login}!`;
    
    form.reset(); /**очищает все поля формы */
  });
});