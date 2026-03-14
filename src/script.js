const printForcast = function (arr) {
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    str = str + `${arr[i]}°C in ${i + 1} days ...`;
  }
  console.log("..." + str);
};

printForcast([17, 21, 23]);
