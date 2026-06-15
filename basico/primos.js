function solution() {
    let num=10; //(num)
    let primos=[];

    if (num < 2){
        return[];
    } else{
        primos.push(2);
    }
   
    for (let n = 3; n <= num; n += 2) {
        let esPrimo = true;

        for (let i = 2; i <= Math.sqrt(n); i++) {
        
            if (n % i === 0) {
                esPrimo = false;
                break;
            }
        }
        if (esPrimo) {
            primos.push(n); // Agregamos el número primo al array
        }
    }
    return primos;
  
  }
  console.log(solution());


/****
 export function solution(num) {
    let primos = [];

    // Si num es menor que 2, devuelve un array vacío
    if (num < 2) {
        return [];
    } else {
        primos.push(2); // Agregar el 2 al array de primos
    }

    // Comenzamos desde 3 y recorremos solo números impares (para mayor eficiencia)
    for (let n = 3; n <= num; n += 2) {
        let esPrimo = true;

        // Comprobamos si n tiene divisores desde 2 hasta sqrt(n)
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                esPrimo = false;
                break;
            }
        }

        if (esPrimo) {
            primos.push(n);
        }
    }

    return primos;
}
***/
