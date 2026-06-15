function algoritmo(){
    let array = [3,1,0,20];
    let max = 0;
    

    for(i=0; i< array.length; i++){
        if( max < array[i]){
            max = array[i];
            
        }

    }
    console.log(max); 

    
}

function algoritmos(){
    let array = [3,1,0,20];
    let max = 0;
    let tamano = array.length;

    for(i=0; i< tamano; i++){
        if( max < array[i]){
            max = array[i];
        }
    }
    console.log(max);
}

/* algoritmo();
algoritmos(); */


/* function multiplicador(){
    var numbers = [27,36,45,54,63,72];
    var longitud = [3,4,5,6,7,8];
   
    let x = 1; 

    while (true) { 
        let valid = true;  

        for (let i = 0; i < numbers.length; i++) {  
            if (longitud[i] * x !== numbers[i]) {
                valid = false;
    
                break; 
                
            }else{
                return `False no todos los valores coinciden`;
            
            }
        }

        if (valid) {
            return `🎉 ¡Encontrado! x = ${x} es el valor correcto.`;
          
        } else {
            x++; 
            
        }
        
    }

} */

/* 
function multiplicador() {
    var numbers = [27,36,45,54,63,72];
    var longitud = [3, 4, 5, 6, 7, 8];

    let x = 1;

    while (true) {
        let valid = true;

        for (let i = 0; i < numbers.length; i++) {
            if (longitud[i] * x !== numbers[i]) {
                valid = false;
                break;
            }
        }

        if (valid) {
            console.log( `🎉 ¡Encontrado! x = ${x} es el valor correcto.`); // Ahora devuelve el resultado
        }

        x++; // Incrementa x si no se ha encontrado el correcto
    }
} */

function multiplicador() {
    var numbers = [27,36,45,54,63,10];
    var longitud = [3, 4, 5, 6, 7, 8];
    let multiplier = 0;
    for (let i = 0; i < numbers.length; i++) {
    let nextMultiplier = numbers[i] / (i + 3);
    if (multiplier === 0 || multiplier === nextMultiplier) {
      multiplier = nextMultiplier
    } else {
      console.log(`false`);
    }
  }
  console.log(multiplier);
}

multiplicador();

