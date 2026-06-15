 
 function solution() {
    var num = 15; 
    let i=0;


    if ( num % 2 !== 0){
        num = num + 1;
        i++;
    } 

 
    while(num > 1){
        num=num/2;
        i++;
    }
    return(i);
            
}
console.log(solution());