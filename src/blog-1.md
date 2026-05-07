Title : Understanding Generics in TypeScript — Write Reusable Code Without Losing Type Safety

Generics help us write reusable functions, components, classes, and interfaces while still keeping strict type safety. Instead of hardcoding data types, we create flexible code that adapts based on the data passed into it.

In this blog, I’ll explain Generics in the simplest way possible with practical examples.

What Are Generics in TypeScript?

Think of Generics as a placeholder for a type.

Instead of saying:

"This function only works with strings"

We say:

"This function can work with any type,
but TypeScript should remember that type"


That’s the magic.

Problem Without Generics

Imagine we want a function that returns the same value passed into it.

Without Generics:

function getValue(value: any): any {
  return value;
}

This works…

But there’s a big issue.

TypeScript no longer knows the returned type.

const result = getValue("Khalid");

result.toUpperCase(); // No type safety

Because result becomes any.

This is risky in large projects.


Solving It Using Generics

Now let’s use Generics.

function getValue<T>(value: T): T {
  return value;
}

Here:

T is a generic type
It acts like a variable for types

Now TypeScript automatically understands the type.

const name = getValue("Khalid");
const age = getValue(25);

console.log(name.toUpperCase());
console.log(age.toFixed(2));

Now everything is strictly typed.

Why Generics Are So Powerful

Generics help us:

Reuse logic
Avoid duplicate code
Maintain type safety
Improve IntelliSense/autocomplete
Reduce runtime bugs

In enterprise-level applications, this matters a lot.


Generic Arrays Example

Let’s create a reusable array function.

function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

Usage:

const firstNumber = getFirstElement([1, 2, 3]);
const firstUser = getFirstElement(["Khalid", "Rahim"]);

console.log(firstNumber);
console.log(firstUser);

TypeScript automatically detects the correct type.


Generics With Interfaces

This is very common in real-world applications.

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

Now we can reuse this interface for different data types.

User Response
interface User {
  name: string;
  age: number;
}

const userResponse: ApiResponse<User> = {
  success: true,
  data: {
    name: "Khalid",
    age: 27,
  },
};
Product Response
interface Product {
  title: string;
  price: number;
}

const productResponse: ApiResponse<Product> = {
  success: true,
  data: {
    title: "Laptop",
    price: 1200,
  },
};

One interface.

Multiple use cases.

Completely type-safe.



Generics With Classes

Generics also work beautifully with classes.

class Box<T> {
  constructor(public value: T) {}

  getValue(): T {
    return this.value;
  }
}

Usage:

const numberBox = new Box<number>(100);
const stringBox = new Box<string>("TypeScript");

console.log(numberBox.getValue());
console.log(stringBox.getValue());

This pattern is used heavily in scalable applications.

Generic Constraints

Sometimes we want flexibility, but with rules.

Example:

We only want objects that have a length property.

function printLength<T extends { length: number }>(item: T) {
  console.log(item.length);
}

Usage:

printLength("Hello");
printLength([1, 2, 3]);

This keeps our code safe while still reusable.



Conclusion

Generics are one of the biggest reasons TypeScript is loved in modern development.

They allow us to write:

reusable code
scalable architecture
safer applications
cleaner developer experience

The best part?

You write flexible code without sacrificing type safety.

When I started using Generics properly in production-level projects, my code became:

easier to maintain
easier to scale
easier to debug

If you're serious about TypeScript, learning Generics deeply is absolutely worth your time.

