function removeSpaceAndReverseString(str: string): string {
  const chars: string[] = [];

  for (let i = 0; i < str.length; i++) {
    if (str[i] != " ") {
      chars.push(str[i]);
    }
  }

  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    const temp = chars[left];
    chars[left] = chars[right];
    chars[right] = temp;
    left++;
    right--;
  }
  return chars.join("");
}
const input = "I love typescript!";
console.log(input.trim());
console.log("Without spaces:", input.split(" ").join(""));
console.log("Reversed Input: " + removeSpaceAndReverseString(input));
