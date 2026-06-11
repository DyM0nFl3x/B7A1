//Problem 1
const filterEvenNumbers = (array: number[]) => array.filter((e) => e % 2 === 0);

//Problem 2
const reverseString = (text: string) => text.split("").reverse().join("");

//Problem 3
type StringOrNumber = number | string;
const checkType = (giveType: StringOrNumber) =>
  typeof giveType === "string" ? "String" : "Number";

//Problem 4
const getProperty = <O, K extends keyof O>(
  details: O,
  keyName: K,
): O[K] | undefined => {
  if (details[keyName]) {
    return details[keyName];
  }
};

//Problem 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
type TReturn = Book & { isRead: boolean };

function toggleReadStatus(value: Book): TReturn {
  return { ...value, isRead: true };
}

//! Problem 6
class Person {
  name: string;
  age: number;

  constructor(personName: string, personAge: number) {
    this.name = personName;
    this.age = personAge;
  }
  class Student   {
    grade :string;
    constructor(parameters) {

    }
    getDetails (){
      return `${name}`
    }
  }
}

//Problem 7
function getIntersection(i1: number[], i2: number[]) {
  return i1.filter((i) => i2.includes(i));
}
