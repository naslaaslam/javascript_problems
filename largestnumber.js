     //largest
            //  for loop//
let large=0
let largest=[1,3,24,4,5]
for(i=0;i<largest.length;i++){
    if(largest[i]>large){
        large=largest[i]
    }
}
console.log(large);

      //    second largest
let array=[1,2,3,4,5,6,7] 
let first=0
let second =0

for(let i=0;i<array.length;i++){
    if(array[i]>first){
        second=first
        first=array[i]
    }
}
console.log(second)
console.log(first);

