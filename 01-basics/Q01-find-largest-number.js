// Given an array of numbers, find and return the largest number without using JavaScript's built-in Math.max() method.
let numbers = [12, 45, 7, 89, 23] ;

function findLargestNumber (arr){

    // Suppose
    let largestNumber = arr[0] ;

    for (let i = 0  ; i < arr.length ; i++){
        if (arr[i] > largestNumber){
            largestNumber = arr[i] ;
        }
    }


    return largestNumber ;

}

console.log(findLargestNumber(numbers));
