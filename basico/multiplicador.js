function multiplicador(){
    var numbers = [27,36,45,54,63,72];
    var longitud = [3,4,5,6,7,8];
   
    let x=1;

    while(longitud.length * x <= numbers.length){
        console.log(`Probando con x = ${x}`);
    
    if(longitud.length * x === numbers.length){
        break;

    } else{
        x++
    }
        x++;
    console.log(x);
    }

}
multiplicador();