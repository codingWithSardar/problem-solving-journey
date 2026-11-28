const numbers = [12, 35, 1, 10, 34, 1];


function findSecondLargestDistinct(arr) {


    let largest ;
    let secondLargest ;


    if (arr[0] > arr[1]){
        secondLargest = arr[1] ;
        
        largest = arr[0] ;
    }
    else {
        largest = arr[1] ;
        secondLargest = arr[0] ;
    }

    for (let i = 2 ; i < arr.length ; i++){
        if (arr[i] > largest){
            largest = arr[i] ;
            secondLargest = largest
        }
        else if (arr[i] > secondLargest && arr[i] !== largest){

            secondLargest = arr[i]

        }
    }

    return secondLargest

}

console.log(findSecondLargestDistinct(numbers));
