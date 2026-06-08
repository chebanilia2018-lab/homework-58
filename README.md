homework-58

Задание №57 (Node.js / crypto)

Описание:
В этом проекте реализованы функции для хеширования данных и проверки паролей с использованием встроенного модуля crypto в Node.js.

Функции:

1. generateHash(input)
- принимает строку
- возвращает SHA-256 хеш в формате hex

2. generatePasswordHash(password, salt, iterations, keylen, digest)
- создаёт хеш пароля с использованием PBKDF2
- используется соль и количество итераций для безопасности

3. verifyPassword(inputPassword, storedHash, salt, iterations, keylen, digest)
- проверяет совпадает ли введённый пароль с сохранённым хешем
- возвращает true или false

Запуск:
node homework.js

Используется:
- Node.js
- встроенный модуль crypto
- ES Modules (type: module)

Репозиторий: https://github.com/chebanilia2018-lab/homework-58.git