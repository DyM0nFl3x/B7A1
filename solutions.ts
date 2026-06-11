//Problem 1
const filterEvenNumbers = (array: number[]) => array.filter((e) => e % 2 === 0);

//Problem 2
const reverseString = (text: string) => text.split("").reverse().join("");

//Problem 3
type StringOrNumber = number | string;
const checkType = (giveType: StringOrNumber) =>
  typeof giveType === "string" ? "String" : "Number";

//Problem 4
const getProperty = <O, K extends keyof O>(details: O, keyName: K): O[K] => {
  return details[keyName];
};

//Problem 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
type TReturn = Book & { isRead: boolean };

function toggleReadStatus(book: Book): TReturn {
  return { ...book, isRead: true };
}

//! Problem 6
class Person {
  name: string;
  age: number;
  constructor(personName: string, personAge: number) {
    this.name = personName;
    this.age = personAge;
  }
}

class Student extends Person {
  grade: string;
  constructor(personName: string, personAge: number, grade: string) {
    super(personName, personAge);
    this.grade = grade;
  }
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

//Problem 7
function getIntersection(i1: number[], i2: number[]): number[] {
  return i1.filter((i) => i2.includes(i));
}
