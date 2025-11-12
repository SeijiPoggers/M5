let mode = "light"; 

function toggleMode(mode) {
 
  let newMode;
  if (mode === "light") {
    newMode = "dark";
  } else {
    newMode = "light";
  }
  console.log("modo dentro da função:", newMode);
  return newMode;
}

const localResult = toggleMode(mode);
console.log("resultado retornado:", localResult);
console.log("modo global ainda é:", mode);

mode = toggleMode(mode);
console.log("modo global agora é:", mode)