// Допоміжна функція: читає число, null — скасовано, NaN — не число
function readNumber(message) {
  const input = prompt(message);

  if (input === null) {
    return null;
  }

  if (input.trim() === '') {
    return NaN;
  }

  return Number(input);
}

// Ex 1
{
  const n = readNumber('Введіть ціле число:');

  if (n === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(n) || !Number.isInteger(n)) {
    console.log('Потрібно ввести ціле число');
  } else {
    console.log(`Число ${n} ${n % 2 === 0 ? 'парне' : 'непарне'}`);
  }
}

// Ex 2
{
  const n = readNumber('Введіть число:');

  if (n === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(n)) {
    console.log('Потрібно ввести число');
  } else if (n > 0) {
    console.log(`Число ${n} додатне`);
  } else if (n < 0) {
    console.log(`Число ${n} від'ємне`);
  } else {
    console.log('Це нуль');
  }
}

// Ex 3
{
  const a = readNumber('Введіть перше число:');

  if (a === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(a)) {
    console.log('Потрібно ввести число');
  } else {
    const b = readNumber('Введіть друге число:');

    if (b === null) {
      console.log('Введення скасовано');
    } else if (Number.isNaN(b)) {
      console.log('Потрібно ввести число');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}

// Ex 4
{
  const grade = readNumber('Введіть оцінку від 1 до 12:');

  if (grade === null) {
    console.log('Введення скасовано');
  } else if (
    Number.isNaN(grade) ||
    !Number.isInteger(grade) ||
    grade < 1 ||
    grade > 12
  ) {
    console.log('Оцінка має бути цілим числом від 1 до 12');
  } else if (grade <= 3) {
    console.log('Початковий рівень');
  } else if (grade <= 6) {
    console.log('Середній рівень');
  } else if (grade <= 9) {
    console.log('Достатній рівень');
  } else {
    console.log('Високий рівень');
  }
}

// Ex 5
{
  const month = readNumber('Введіть номер місяця (1–12):');

  if (month === null) {
    console.log('Введення скасовано');
  } else if (
    Number.isNaN(month) ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    console.log('Такого місяця немає');
  } else if (month === 12 || month === 1 || month === 2) {
    console.log('Зима');
  } else if (month >= 3 && month <= 5) {
    console.log('Весна');
  } else if (month >= 6 && month <= 8) {
    console.log('Літо');
  } else {
    console.log('Осінь');
  }
}

// Ex 6
{
  const t = readNumber('Введіть температуру повітря (°C):');

  if (t === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(t)) {
    console.log('Потрібно ввести число');
  } else if (t < -10) {
    console.log('Дуже холодно, краще залишитися вдома');
  } else if (t <= 0) {
    console.log('Зимова куртка, шапка й рукавиці');
  } else if (t <= 10) {
    console.log('Демісезонна куртка');
  } else if (t <= 20) {
    console.log('Светр або вітровка');
  } else {
    console.log('Футболка');
  }
}

// Ex 7
{
  const year = readNumber('Введіть рік:');

  if (year === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(year) || !Number.isInteger(year) || year <= 0) {
    console.log('Рік має бути цілим додатним числом');
  } else {
    const isLeap =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

    console.log(
      `${year} — ${isLeap ? 'високосний' : 'звичайний'} рік`
    );
  }
}

// Ex 8
{
  const age = readNumber('Введіть вік:');

  if (age === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(age) || !Number.isInteger(age) || age < 0) {
    console.log('Вік має бути цілим невід’ємним числом');
  } else {
    const isWeekend = confirm('Сьогодні вихідний?');
    const isStudent = confirm('Ви студент?');

    const basePrice = isWeekend ? 200 : 150;
    let price = basePrice;

    if (age < 6) {
      price = 0;
    } else {
      let discount = 0;

      if ((age >= 6 && age <= 17) || age >= 60) {
        discount = 0.3;
      }

      if (isStudent && 0.2 > discount) {
        discount = 0.2;
      }

      price = basePrice * (1 - discount);
    }

    console.log(`Ціна квитка: ${price} грн`);
  }
}

// Ex 9
{
  const LOGIN = 'student';
  const PASSWORD = 'js2026';

  const loginInput = prompt('Введіть логін:');

  if (loginInput === null) {
    console.log('Вхід скасовано');
  } else {
    const login = loginInput.trim().toLowerCase();

    if (login === '') {
      console.log('Логін не може бути порожнім');
    } else if (login !== LOGIN) {
      console.log('Користувача не знайдено');
    } else {
      const passwordInput = prompt('Введіть пароль:');

      if (passwordInput === null) {
        console.log('Вхід скасовано');
      } else if (passwordInput === PASSWORD) {
        console.log('Вітаємо, student!');
      } else {
        console.log('Неправильний пароль');
      }
    }
  }
}

// Ex 10
{
  const a = readNumber('Введіть сторону a:');

  if (a === null) {
    console.log('Введення скасовано');
  } else {
    const b = readNumber('Введіть сторону b:');

    if (b === null) {
      console.log('Введення скасовано');
    } else {
      const c = readNumber('Введіть сторону c:');

      if (c === null) {
        console.log('Введення скасовано');
      } else if (
        Number.isNaN(a) ||
        Number.isNaN(b) ||
        Number.isNaN(c) ||
        a <= 0 ||
        b <= 0 ||
        c <= 0
      ) {
        console.log('Сторони мають бути додатними числами');
      } else if (a + b <= c || a + c <= b || b + c <= a) {
        console.log('Трикутник з такими сторонами не існує');
      } else {
        let type;

        if (a === b && b === c) {
          type = 'Рівносторонній трикутник';
        } else if (a === b || a === c || b === c) {
          type = 'Рівнобедрений трикутник';
        } else {
          type = 'Різносторонній трикутник';
        }

        const isRight =
          a * a + b * b === c * c ||
          a * a + c * c === b * b ||
          b * b + c * c === a * a;

        console.log(isRight ? `${type}, прямокутний` : type);
      }
    }
  }
}

// Ex 11
{
  const n = readNumber('Введіть кількість товарів:');

  if (n === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(n) || !Number.isInteger(n) || n < 0) {
    console.log('Кількість має бути цілим невід’ємним числом');
  } else {
    const sum = readNumber('Введіть суму замовлення, грн:');

    if (sum === null) {
      console.log('Введення скасовано');
    } else if (Number.isNaN(sum) || sum < 0) {
      console.log('Сума має бути невід’ємним числом');
    } else {
      let word;

      if (n % 10 === 1 && n % 100 !== 11) {
        word = 'товар';
      } else if (
        (n % 10 === 2 || n % 10 === 3 || n % 10 === 4) &&
        n % 100 !== 12 &&
        n % 100 !== 13 &&
        n % 100 !== 14
      ) {
        word = 'товари';
      } else {
        word = 'товарів';
      }

      const delivery = sum >= 1000 ? 'безкоштовна' : '80 грн';

      console.log(`У кошику ${n} ${word}`);
      console.log(`Доставка: ${delivery}`);
    }
  }
}

// Ex 12
{
  // а) Помилка: 18 <= age <= 60 не працює як діапазон.
  // Спочатку обчислюється 18 <= age, потім true/false порівнюється з 60.
  const age = 75;

  if (age >= 18 && age <= 60) {
    console.log('Робочий вік');
  }

  // б) Помилка: = це присвоєння, а не порівняння.
  let role = 'user';

  if (role === 'admin') {
    console.log('Панель адміністратора');
  }

  // в) Помилка: 0 є falsy, тому if (count) несправді вважає 0 відсутністю.
  const count = 0;

  if (count >= 0) {
    console.log(`На складі: ${count}`);
  } else {
    console.log('Кількість не вказано');
  }

  // г) Помилка: без фігурних дужок другий console.log виконується завжди.
  const isAdmin = false;

  if (isAdmin) {
    console.log('Доступ дозволено');
    console.log('Усі записи видалено');
  }

  // ґ) Помилка: порядок гілок від меншого до більшого.
  // Для 95 першою спрацьовує score >= 60.
  const score = 95;

  if (score >= 90) {
    console.log('Відмінно');
  } else if (score >= 75) {
    console.log('Добре');
  } else if (score >= 60) {
    console.log('Задовільно');
  }

  // д) Помилка: answer уже число, а порівнюється з рядком '5'.
  const answer = Number(prompt('Скільки буде 2 + 3?'));

  if (answer === 5) {
    console.log('Правильно!');
  }
}

// Ex 13
{
  const age = 20;
  const hasTicket = false;

  const oldCondition = !(age >= 18 && hasTicket);
  const newCondition = age < 18 || !hasTicket;

  console.log('а) де Морган:', oldCondition, newCondition);

  const isWeekend = true;
  const isHoliday = false;

  const oldCondition2 = !(isWeekend || isHoliday);
  const newCondition2 = !isWeekend && !isHoliday;

  console.log('б) де Морган:', oldCondition2, newCondition2);

  const x = 5;

  const oldCondition3 = !(x > 0 && x < 10);
  const newCondition3 = x <= 0 || x >= 10;

  console.log('в) де Морган:', oldCondition3, newCondition3);

  const user = {
    age: 20,
    balance: 500,
    isBlocked: false
  };
  const price = 300;

  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;

  if (isAdult && canAfford && isActive) {
    console.log('Можна купити');
  }
}

// Ex 14
{
  const weight = readNumber('Введіть вагу, кг:');

  if (weight === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(weight)) {
    console.log('Вага має бути числом');
  } else {
    const height = readNumber('Введіть зріст, см:');

    if (height === null) {
      console.log('Введення скасовано');
    } else if (Number.isNaN(height)) {
      console.log('Зріст має бути числом');
    } else if (weight < 20 || weight > 300) {
      console.log('Вага має бути від 20 до 300 кг');
    } else if (height < 50 || height > 250) {
      console.log('Зріст має бути від 50 до 250 см');
    } else {
      const bmi = weight / ((height / 100) ** 2);
      const rounded = Math.round(bmi * 10) / 10;

      let category;

      if (rounded < 18.5) {
        category = 'недостатня вага';
      } else if (rounded < 25) {
        category = 'норма';
      } else if (rounded < 30) {
        category = 'надлишкова вага';
      } else {
        category = 'ожиріння';
      }

      console.log(`ІМТ ${rounded.toFixed(1)} — ${category}`);
    }
  }
}

// Ex 15
{
  const x = readNumber('Введіть координату x:');

  if (x === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(x)) {
    console.log('Координата x має бути числом');
  } else {
    const y = readNumber('Введіть координату y:');

    if (y === null) {
      console.log('Введення скасовано');
    } else if (Number.isNaN(y)) {
      console.log('Координата y має бути числом');
    } else if (x === 0 && y === 0) {
      console.log('Початок координат');
    } else if (x === 0) {
      console.log('Точка лежить на осі Y');
    } else if (y === 0) {
      console.log('Точка лежить на осі X');
    } else if (x > 0 && y > 0) {
      console.log('I чверть');
    } else if (x < 0 && y > 0) {
      console.log('II чверть');
    } else if (x < 0 && y < 0) {
      console.log('III чверть');
    } else {
      console.log('IV чверть');
    }
  }
}

// Ex 16
{
  const weight = readNumber('Введіть вагу посилки, кг:');

  if (weight === null) {
    console.log('Введення скасовано');
  } else if (Number.isNaN(weight)) {
    console.log('Вага має бути числом');
  } else if (weight < 0 || weight > 30) {
    console.log('Вага має бути від 0 до 30 кг');
  } else {
    const zone = readNumber('Введіть зону (1 — місто, 2 — область, 3 — Україна):');

    if (zone === null) {
      console.log('Введення скасовано');
    } else if (Number.isNaN(zone) || !Number.isInteger(zone) || zone < 1 || zone > 3) {
      console.log('Зона має бути 1, 2 або 3');
    } else {
      const sum = readNumber('Введіть суму замовлення, грн:');

      if (sum === null) {
        console.log('Введення скасовано');
      } else if (Number.isNaN(sum) || sum < 0) {
        console.log('Сума має бути невід’ємним числом');
      } else {
        const isUrgent = confirm('Потрібна термінова доставка?');

        let base;

        if (zone === 1) {
          base = 60;
        } else if (zone === 2) {
          base = 90;
        } else {
          base = 120;
        }

        const extra = weight > 2 ? Math.ceil(weight - 2) * 10 : 0;
        let cost = base + extra;

        if (isUrgent) {
          cost = cost * 1.5;
        }

        if (sum >= 2000 && !isUrgent) {
          cost = 0;
        }

        console.log(`Вартість доставки: ${cost} грн`);
      }
    }
  }
}

// Ex 17
{
  const userInput = prompt('Ваш вибір: камінь, ножиці або папір');

  if (userInput === null) {
    console.log('Введення скасовано');
  } else {
    const user = userInput.trim().toLowerCase();

    if (user !== 'камінь' && user !== 'ножиці' && user !== 'папір') {
      console.log('Потрібно ввести: камінь, ножиці або папір');
    } else {
      const random = Math.floor(Math.random() * 3);
      const computer =
        random === 0 ? 'камінь' : random === 1 ? 'ножиці' : 'папір';

      const userWins =
        (user === 'камінь' && computer === 'ножиці') ||
        (user === 'ножиці' && computer === 'папір') ||
        (user === 'папір' && computer === 'камінь');

      console.log(`Ваш вибір: ${user}`);
      console.log(`Вибір комп’ютера: ${computer}`);

      if (user === computer) {
        console.log('Нічия');
      } else if (userWins) {
        console.log('Ви перемогли');
      } else {
        console.log('Переміг комп’ютер');
      }
    }
  }
}
