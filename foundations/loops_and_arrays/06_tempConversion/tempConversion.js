const convertToFahrenheit = function(a) {
  let deg = a*(9/5) + 32;
  return Math.round(deg * 10) / 10;
};

const convertToCelsius = function(a) {
  let deg = (a - 32)*(5/9);
  return Math.round(deg * 10)/ 10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
