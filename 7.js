let x = 10;

function shadowExample(x) {
  console.log("parâmetro x:", x);
  console.log("global x acessível via window.x (ou globalThis.x):", globalThis.x);
}

shadowExample(20);
