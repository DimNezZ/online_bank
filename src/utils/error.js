const ERROR_CODES = {
  EMAIL_NOT_FOUND: 'Пользователь с таким email не был найден',
  INVALID_PASSWORD: 'Пароль неверный',
  INVALID_LOGIN_CREDENTIALS: 'Данные недействительны',
  auth: 'Необходимо войти в систему',
}

export function customError(code) {
  return ERROR_CODES[code] ? ERROR_CODES[code] : `Неизвестная ошибка ${code}`
}
