## Blog Post 1: TypeScript-এ Interface এবং Type-এর মধ্যে পার্থক্য

TypeScript নিয়ে কাজ করতে গিয়ে প্রায়ই `interface` আর `type` এর মধ্যে কনফিউশন হয়। দুটোই একই রকম কাজ করলেও কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

**প্রধান পার্থক্যসমূহ:**

**১. Declaration Merging**

Interface একই নামে একাধিকবার declare করলে সেগুলো automatically merge হয়ে যায়। এটাকে বলে Declaration Merging। কিন্তু type এ এই সুবিধা নেই।

```typescript
interface User {
  name: string;
}

interface User {
  age: number;
}

// দুটো User interface একসাথে merge হয়ে গেছে
const user: User = {
  name: "আহমেদ",
  age: 25
};
```

**২. Union এবং Intersection Types**

Type alias দিয়ে সহজেই union (|) এবং intersection (&) করা যায়।

```typescript
type ID = string | number;
type Staff = Person & Employee;
```

**৩. Primitive Types**

Interface শুধুমাত্র object shape define করার জন্য। কিন্তু type দিয়ে primitives, unions, tuples সবকিছু define করা যায়।

```typescript
type Name = string;
type Point = [number, number];
type Status = "active" | "inactive";
```

**৪. Extending vs Intersection**

Interface `extends` keyword দিয়ে extend হয়, আর type intersection (&) দিয়ে combine হয়।

**কখন কোনটা ব্যবহার করবেন?**

আমার অভিজ্ঞতায়, object shapes এর জন্য `interface` এবং complex types যেমন unions/intersections এর জন্য `type` ব্যবহার করা ভালো। তবে এটা পুরোপুরি personal preference এর উপরও নির্ভর করে।

---

## Blog Post 2: TypeScript-এ Union এবং Intersection Types এর ব্যবহার

TypeScript-এর শক্তিশালী features গুলোর মধ্যে Union এবং Intersection Types অন্যতম। চলুন দেখি এগুলো কীভাবে কাজ করে।

### Union Types (|)

Union type ব্যবহার করে একটা variable একাধিক type এর মান hold করতে পারে। `|` (pipe) symbol দিয়ে এটা লেখা হয়।

**উদাহরণ ১: Basic Union**

```typescript
type ID = string | number;

function printID(id: ID) {
  console.log("ID: " + id);
}

printID(101);        // works
printID("ABC123");   // also works
```

এখানে `ID` type হতে পারে string অথবা number - যেকোনো একটা।

**উদাহরণ ২: Literal Union Types**

```typescript
type Status = "pending" | "approved" | "rejected";

function updateStatus(status: Status) {
  console.log("Status: " + status);
}

updateStatus("approved");  // valid
// updateStatus("completed"); // এটা error দিবে
```

এই pattern অনেক useful যখন আপনি specific values এর মধ্যে limit করতে চান।

### Intersection Types (&)

Intersection type একাধিক types কে একসাথে combine করে। `&` symbol দিয়ে লেখা হয়। মানে হলো - সব properties থাকতেই হবে।

**উদাহরণ ১: Combining Object Types**

```typescript
type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

type Staff = Person & Employee;

const staff: Staff = {
  name: "করিম",
  age: 28,
  employeeId: 101,
  department: "IT"
};
// সব properties লাগবে, কোনো একটা বাদ দিলে error
```

**উদাহরণ ২: Multiple Intersections**

```typescript
type Address = {
  city: string;
  country: string;
};

type Contact = {
  email: string;
  phone: string;
};

type UserInfo = Address & Contact;

const user: UserInfo = {
  city: "Dhaka",
  country: "Bangladesh",
  email: "user@example.com",
  phone: "01700000000"
};
```

### Union এবং Intersection একসাথে

আরও complex scenarios এ দুটো একসাথেও ব্যবহার করা যায়:

```typescript
type Admin = {
  role: "admin";
  permissions: string[];
};

type User = {
  role: "user";
  name: string;
};

type Account = (Admin | User) & {
  id: number;
};

// এখানে Account হতে পারে Admin অথবা User, তবে id থাকতেই হবে
```

### সংক্ষেপে

- **Union (|)**: "এটা **অথবা** ওটা" - যেকোনো একটা type
- **Intersection (&)**: "এটা **এবং** ওটা" - সব properties একসাথে

Real-world projects এ এই দুটো feature খুবই কাজে লাগে। বিশেষ করে যখন flexible কিন্তু type-safe code লিখতে হয়।
