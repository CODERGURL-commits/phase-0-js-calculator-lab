const calculator = {
  history: [],

  calculate(num1, num2, operator) {
    let result;

    if (operator === '+') {
      result = num1 + num2;
    } else if (operator === '-') {
      result = num1 - num2;
    } else if (operator === '*') {
      result = num1 * num2;
    } else if (operator === '/') {
      result = num2 !== 0 ? num1 / num2 : "Error: division by zero";
    } else {
      return "Invalid operator";
    }

    const record = `${num1} ${operator} ${num2} = ${result}`;
    this.history.push(record);

    return result;
  },

  showHistory() {
    if (this.history.length === 0) {
      return "No calculations yet.";
    }
    return this.history.join('\n');
  }
};

// Examples
console.log(calculator.calculate(23, 23, '+'));  // 46
console.log(calculator.calculate(21, 3, '/')); // 7
console.log(calculator.calculate(23, 6, '*'));  // 138
console.log(calculator.calculate(56, 23, '-')) //33

console.log(calculator.showHistory());
