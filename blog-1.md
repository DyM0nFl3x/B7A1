# কেন TypeScript-এ 'any' ক্ষতিকর এবং 'unknown' আমার কাছে নিরাপদ choice?

## Introduction
আমি যখন টাইপ না জানা ডেটা নিয়ে কাজ করি, তখন শর্টকাট হিসেবে `any` ব্যবহার করলে TypeScript-এর আসল সুবিধাই নষ্ট হয়ে যায়। এই ব্লগে আমি দেখাবো কেন আমি `any` এড়িয়ে চলি এবং কীভাবে `unknown` ও Type Narrowing আমার কোড নিরাপদ রাখে।

---

## Type Safety Hole: 'any' কেন ক্ষতিকর?
`any` ব্যবহারের মানে হলো আমি কম্পাইলারকে বলছি টাইপ চেক না করতে। এতে কোড কম্পাইল হলেও রানটাইমে ক্র্যাশ করতে পারে।

```typescript
let myData: any = "Hello World";
myData.toFixed(2); // রানটাইমে ক্র্যাশ করবে!
```

---

## Safer Choice: 'unknown' কেন নিরাপদ?
`unknown` টাইপ নিশ্চিত না করা পর্যন্ত আমাকে ওই ভ্যালু নিয়ে কোনো কাজই করতে দেয় না। এটিই এর বড় নিরাপত্তা।

```typescript
let secureData: unknown = "Hello World";
// secureData.toFixed(2); // TypeScript এখানে এরর দেবে
```

---

## সমাধান: Type Narrowing কি?
`unknown` ভ্যালু ব্যবহার করতে আমি **Type Narrowing** (যেমন `typeof`) দিয়ে ভ্যালুটির আসল টাইপ নিশ্চিত করে নিই।

```typescript
function processInput(input: unknown) {
  if (typeof input === "string") return input.toUpperCase();
  if (typeof input === "number") return input.toFixed(2);
}
```

---

## Conclusion
সংক্ষেপে, `any` আপনার কোডকে অনিরাপদ করে তোলে এবং বড় বিপদের ঝুঁকি বাড়ায়। অন্যদিকে, `unknown` আপনাকে বাধ্য করে নিরাপদ কোড লিখতে। তাই অনিশ্চিত ডেটা হ্যান্ডেল করার জন্য `unknown` এবং Type Narrowing-ই হলো সেরা কম্বিনেশন।
