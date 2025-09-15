const { URL } = require('url');

// Константи
const currency = "USD";
const date_from = "20220707";
const date_to = "20220719";

// Базовий URL
const url = new URL("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange");

// Параметри
url.searchParams.append("valcode", currency);
url.searchParams.append("date", date_from);
url.searchParams.append("date", date_to);
url.searchParams.append("json", "");

// Вивід
console.log(url.toString());