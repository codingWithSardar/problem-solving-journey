const numbers = [4, 9, 2, 7];


function findLargestNumber (arr){

    let largest = arr[0] ;


    for (let i = 0 ; i < arr.length ; i++){
        if (arr[i] > largest){
            largest = arr[i]
        }
    }

    return largest ;

}
console.log(findLargestNumber(numbers));
