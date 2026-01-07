// Test ternary condition positioning

// Assignment ternary - condition should stay on same line
const something = condition === true ? "this value" : "that value";

// Variable declaration ternary  
const anotherExample = someCheck && anotherCheck ? result1 : result2;

// Complex condition
const complex = user.isActive && user.hasPermission ? user.profile.displayName : "Guest User";

// Return ternary (not assignment)
function test() {
  return condition ? value1 : value2;
}

// Nested ternary
const nested = condition1 ? option1 : condition2 ? option2 : defaultOption; 