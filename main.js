export function productInfo(title,price){
    console.log(`San pham :${title}, Gia: ${price} VND`)
}

export function greetings(fname){
    console.log(`Xin Chao , ${fname}`)
}

export function sumUpTo(n){
    let sum = 0;
    for(let i = 0 ; i<=n ; i++){
        sum+=i
    }
    console.log(sum)
}

export function square(n){
    console.log(Math.pow(n,2))
}

export function isEven(num){
    if(num%2===0) console.log("Even")
        return false
}

export function firstElement(arr){
    console.log(arr[0])
}

export function sum(...args){
    let total = 0
    for(let i = 0 ; i <args.length;i++){
        total+=args[i]
    }
    console.log(total)
}
 export const user = { name: "Nam", age: 30 };

 export const people = [{ name: "An" }, { name: "Bình" }];
 export function value(people){
       for (const person of people) {
        console.log(person.name);
    }

 }
 export function stringLenght(str){
    console.log(str.length);
 }

