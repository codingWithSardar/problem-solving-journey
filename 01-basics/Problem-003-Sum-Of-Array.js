const numbers = [2, 4, 6];

function calculateSum(arr) {

    let total = 0 ;

    for (let i = 0 ; i < arr.length ; i++){
        total += arr[i]
    }

    return total ;
}


console.log(calculateSum(numbers));
