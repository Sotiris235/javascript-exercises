const removeFromArray = function(arr, ...num) {
    let test = arr;
    for (i = 0; i < num.length; i++){
       test = test.filter((iter) => iter !== num[i]);
    }
    return test;

};

// Do not edit below this line
module.exports = removeFromArray;
