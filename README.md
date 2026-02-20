

## ❓ 1) What is the difference between null and undefined?

JavaScript এ `null` এবং `undefined` – দুটোই এমন একটি value বোঝায় যেখানে কোনো ডাটা নেই। কিন্তু এদের মধ্যে ছোট একটা পার্থক্য আছে।

🔹 **undefined**  
যখন কোনো variable declare করা হয় কিন্তু তাকে কোনো value assign করা হয় না, তখন তার default value হয় `undefined`।

🔹 null
null হচ্ছে একটি intentional value। অর্থাৎ developer নিজে বুঝিয়ে দেয় যে এখানে ইচ্ছা করে কোনো value রাখা হয়নি।


❓ 2) What is the use of the map() function in JavaScript? How is it different from forEach()?

🔹 map() function এর ব্যবহার:

map() ব্যবহার করা হয় যখন আমরা একটি array এর প্রতিটি element এর উপর কাজ করে একটি নতুন array তৈরি করতে চাই।


🔹 forEach() function:

forEach() array এর প্রতিটি element এর উপর কাজ করে কিন্তু নতুন কোনো array return করে না।

❓ 3) What is the difference between == and ===?

JavaScript এ == এবং === দুটোই comparison operator, কিন্তু এদের কাজ আলাদা।

🔹 == (Loose Equality):
এটি value compare করে কিন্তু data type check করে না।



🔹 === (Strict Equality):
এটি value এবং data type দুটোই check করে।



❓ 4) What is the significance of async/await in fetching API data?

JavaScript এ যখন আমরা কোনো API থেকে data fetch করি, তখন সেটি asynchronous operation হয়। অর্থাৎ data আসতে কিছুটা সময় লাগে।

async/await ব্যবহার করলে এই asynchronous কাজগুলো synchronous এর মতো সহজভাবে লেখা যায়।



 এর সুবিধা:

Promise এর .then() ব্যবহার করতে হয় না

Error handle করা সহজ হয়

Code clean ও human-readable হয়

❓ 5) Explain the concept of Scope in JavaScript (Global, Function, Block)

Scope বলতে বোঝায় একটি variable কোথা থেকে access করা যাবে।

🔹 Global Scope:
যে variable function এর বাইরে declare করা হয়, সেটি যেকোনো জায়গা থেকে access করা যায়।



🔹 Function Scope:
যে variable function এর ভিতরে declare করা হয়, সেটি শুধু ওই function এর ভিতরেই ব্যবহার করা যায়।



🔹 Block Scope:
let এবং const দিয়ে declare করা variable {} এর ভিতরে সীমাবদ্ধ থাকে।



