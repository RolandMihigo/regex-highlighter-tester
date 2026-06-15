const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");
const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags() {
  let flags = "";

  if (caseInsensitiveFlag.checked) {
    flags += "i";
  }

  if (globalFlag.checked) {
    flags += "g";
  }

  return flags;
}

testButton.addEventListener("click", () => {
  const regex = new RegExp(regexPattern.value, getFlags());

  const text = stringToTest.innerHTML;

  const matches = text.match(regex);

  if (!matches) {
    testResult.innerText = "no match";
    return;
  }

  testResult.innerText = matches.join(", ");

  stringToTest.innerHTML = text.replace(
    regex,
    (match) => `<span class="highlight">${match}</span>`,
  );
});
