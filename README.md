# TypeScript Assignment - 1

Welcome to my submission for TypeScript Assignment 1. This repository contains solutions to the 7 coding problems and 2 technical blog posts as per the assignment guidelines.

---

## 📁 File Structure
The project repository is structured strictly according to the guidelines:
```text
├── solutions.ts   # Contains all 7 solved coding problems
├── blog-1.md      # Blog Post on 'any' vs 'unknown' and Type Narrowing
├── blog-2.md      # Blog Post on TypeScript Generics and Reusability
└── README.md      # Project documentation and guide (This file)
```

---

##  Features & Solved Problems (solutions.ts)
The `solutions.ts` file includes the following clean, typed, and fully functional TypeScript solutions:
1. **Problem 1 (`filterEvenNumbers`)**: Filters out and returns only even numbers from an array.
2. **Problem 2 (`reverseString`)**: Reverses any given input string.
3. **Problem 3 (`checkType`)**: Uses type guards to safely identify `String` or `Number` from a union type.
4. **Problem 4 (`getProperty`)**: A generic function using constraints to safely retrieve an object's property value.
5. **Problem 5 (`toggleReadStatus`)**: Implements an interface and intersection type to toggle a book's read status.
6. **Problem 6 (`Student Class`)**: Demonstrates OOP pillars (Inheritance and Subclasses) with a customized `getDetails()` method.
7. **Problem 7 (`getIntersection`)**: Returns a typed array containing common elements from two separate number arrays.

---

##  How to Run the Project Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/DyM0nFl3x/B7A1
   cd B7A1
   ```

2. **Install TypeScript globally (if not installed):**
   ```bash
   npm install -g typescript ts-node
   ```

3. **Run or compile the solutions:**
   To run and test the TypeScript file directly using `ts-node`:
   ```bash
   ts-node solutions.ts
   ```