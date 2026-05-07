
// Problem 1

function filterEvenNumbers(numbers: number[]) : number[]{
    return numbers.filter((number) => number % 2 === 0 );
}

// Problem 2

function reverseString( name : string) :string {
    return name.split("").reverse().join("");
}

// Problem 3

type StringOrNumber = string | number ;

function checkType ( value : StringOrNumber)  {
    if(typeof value === "number"){
        return "Number" ;
    }else if (typeof value === "string"){
           return "String" ;
    }
}

// Problem 4

function getProperty<T, K extends keyof T> (object: T,key: K ) : T[K] {
   return object[key];
}

const user = {
    id : 1,
    name: "John Doe",
    age: 21
}

getProperty(user, "name");

// Problem 5

interface Book {
    title: string;
    author: string;
    publishedYear : number 
}

function toggleReadStatus (book : Book) : Book & {isRead : boolean}{
    return {
        ...book,
        isRead: true
    }
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
toggleReadStatus(myBook);

// Problem 6

class Person {
    name : string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade : string;

    constructor(name: string, age: number, grade: string){
        super(name,age)
        this.grade = grade;
    }

    getDetails() : string{
       return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

// Problem 7

function getIntersection (num1 : number[], num2 : number[] ) : number[]{
  return  num1.filter((number) => num2.includes(number));

}
getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])