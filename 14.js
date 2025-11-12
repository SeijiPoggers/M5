let analysisType = "sum";

function analyzeNumbers(analysisType, numbers) {

  console.log("valor do parâmetro (shadowed) analysisType dentro da função:", analysisType);
  console.log("valor da global analysisType via globalThis.analysisType:", globalThis.analysisType);

  function sumNumbers(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
      total += arr[i];
    }
    return total;
  }

  function averageNumbers(arr) {
    if (arr.length === 0) return 0;
    const total = sumNumbers(arr);
    return total / arr.length;
  }

  if (analysisType === "sum") {
    return sumNumbers(numbers);
  } else if (analysisType === "average") {
    return averageNumbers(numbers);
  } else {
    throw new Error("Tipo de análise desconhecido: " + analysisType);
  }
}

console.log(analyzeNumbers("sum", [1, 2, 3, 4]));
console.log(analyzeNumbers("average", [1, 2, 3, 4]));

console.log("global analysisType após chamadas:", analysisType);

