const numbers = [4, 9, 2, 7, 1, 6];


function findSmallestNumber (arr){

    let smallest = arr[0] ;


    for (let i = 0 ; i < arr.length ; i++){
        if (arr[i] < smallest){
            smallest = arr[i]
        }
    }

    return smallest ;

}
console.log(findSmallestNumber(numbers));
