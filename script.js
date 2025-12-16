function chunkArrayInGroups(arr,n){
    const splitArray = [];

    for(let i = 0; i < arr.length; i += n){
        const arrSlice = arr.slice(i, i + n);
        splitArray.push(arrSlice);
    }
    return splitArray;
}

/*function chunkArrayInGroups(arr,n){
    const result = [];

    while(arr.length){
        result.push(arr.splice(0,n)) 
    }
    return result;
}*/
