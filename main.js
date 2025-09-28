const { URL } = require('url');

// Константи
const currency = "USD";
const date_from = "20220707";
const date_to = "20220719";

// Базовий URL
const url = new URL("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange");

// Параметри
url.searchParams.append("valcode", currency);
url.searchParams.append("start", date_from);
url.searchParams.append("end", date_to);
// додаємо json так, щоб було без "="
let finalUrl = url.toString() + "&json";

// Вивід
console.log(finalUrl);