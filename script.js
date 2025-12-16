function chunkArrayInGroups(arr,n){
    const splitArray = [];

    for(let i = 0; i < arr.length; i += n){
        const arrSlice = arr.slice(i, i + n);
        splitArray.push(arrSlice);
    }
    return splitArray;
}

const result = chunkArrayInGroups(["a", "b", "c", "d"], 2);
console.log(result); // [["a", "b"], ["c", "d"]]

const result1 = chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3);
console.log(result1) // [[0, 1, 2], [3, 4, 5]]

const result2 = chunkArrayInGroups([0, 1, 2, 3, 4, 5], 2);
console.log(result2) // [[0, 1], [2, 3], [4, 5]]

const result3 = chunkArrayInGroups([0, 1, 2, 3, 4, 5], 4);
console.log(result3) // [[0, 1, 2, 3], [4, 5]] 

const result4 = chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6], 3);
console.log(result4) // [[0, 1, 2], [3, 4, 5], [6]]

const result5 = chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 4);
console.log(result5) // [[0, 1, 2, 3], [4, 5, 6, 7], [8]]

const result6 =  chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 2);
console.log(result6) //[[0, 1], [2, 3], [4, 5], [6, 7], [8]]

/*function chunkArrayInGroups(arr,n){
    const result = [];

    while(arr.length){
        result.push(arr.splice(0,n)) 
    }
    return result;
}*/
