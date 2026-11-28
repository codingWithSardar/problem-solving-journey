const numbers = [1, 2, 2, 3, 1];

function removeDuplicates(arr)  {
      
    let uniqueArray = [] ;

    for (let i = 0 ; i < arr.length ; i++){
        if (!uniqueArray.includes(arr[i])){
            uniqueArray.push(arr[i])
        }
    }

    return uniqueArray ;
}

console.log(removeDuplicates(numbers));
