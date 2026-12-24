// GENERICS

// function addAtBeginning<T>(item: T, collection: T[]): T[] {
//   return [item, ...collection];
// }

// const numberArray = addAtBeginning<number>(98, [99, 91, 94, 95]);
// console.log(typeof numberArray[0]); // number

// const stringArray = addAtBeginning<string>("Joey", [
//   "Monica",
//   "Ross",
//   "Rachel",
// ]);
// console.log(typeof stringArray[0]); // string

// type Todo = { id: number; label: string };
// const todoArray = addAtBeginning<Todo>({ id: 99, label: "shopping" }, [
//   { id: 100, label: "planting" },
//   { id: 101, label: "insurance" },
// ]);

// console.log(typeof todoArray[0]); // object

// class Stack<T extends { id: number }> {
//   private items: T[] = [];

//   addItem(item: T) {
//     this.items.push(item);
//   }

//   getItems(): T[] {
//     return this.items.slice(0);
//   }

//   removeItem(index: number) {
//     // remove item based on index
//     this.items.splice(index, 1);
//   }
// }

// const todoStack = new Stack<Todo>();
// todoStack.addItem({ id: 101, label: "renew car insurance" });
// todoStack.addItem({ id: 102, label: "pot the plants" });
// console.log(todoStack.getItems());
// todoStack.removeItem(1);
// console.log(todoStack.getItems());

// // const stringStack = new Stack<string>();       // ERROR

// interface Resource<T, K> {
//   resourceName: T;
//   resourceLocation: K;
// }

// let serverOne: Resource<string, number> = {
//   resourceName: "Server 1",
//   resourceLocation: 14.44,
// };

// DECORATORS

// function log(method: any, context: ClassMethodDecoratorContext) {
//   return function (this: any, ...args: any[]) {
//     console.log(`${String(context.name)} with argument : ${args}`);
//     return method.apply(this, [(args[0] = 100), (args[1] = 101)]);
//   };
// }

// function uppercase(_: undefined, context: ClassFieldDecoratorContext) {
//   return function (initialValue: string) {
//     return initialValue.toUpperCase();
//   };
// }

// class Test {
//   @uppercase
//   userRole = "admin";

//   @log
//   sum(a: number, b: number) {
//     return a + b;
//   }
// }

// const t = new Test();
// console.log(t.sum(2, 4));
// console.log("Role : ", t.userRole);

// PROMISES : placeholder for asynchronously delivered values
// - PENDING : intial state; not settled
// - SETTLED : either successfully (RESOLVED) or rejected (REJECT)

// function demoPromise(): Promise<{ message: string }> {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve({ message: "SUCCESS" });
//     }, 1500);
//   });
// }

// function consumePromise() {
//   demoPromise().then((response) =>
//     console.log("Response : ", response.message),
//   );
// }

// async function consumerPromiseAsync() {
//   const response = await demoPromise();
//   console.log("Async Response  ", response.message);
// }

// consumePromise();
// consumerPromiseAsync();

interface Post {
  id: number;
  title: string;
  body: string;
}
// Discriminated Union with Generics
type FetchResult<T> =
  | { ok: true; data: T; status: number }
  | { ok: false; errorMessage: string; status?: number };

async function safeFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<FetchResult<T>> {
  try {
    const response = await fetch(url, { ...options });
    if (!response.ok) {
      return {
        ok: false,
        errorMessage: response.statusText,
        status: response.status,
      };
    }

    const data = await response.json();
    return { ok: true, data: data as T, status: response.status };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error ? err.message : "Unknown Network Error",
    };
  }
}

async function getPost(postId: number) {
  const result = await safeFetch<Post>(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
  );
  if (!result.ok) {
    console.log("Error Caught : ", result.errorMessage);
    return;
  }

  console.log("Post Title : ", result.data.title);
}

getPost(199);

async function createPost() {
  // type CreatePostDto = Pick<Post, "id">;     // NOT RELEVANT
  const result = await safeFetch<Post>(
    `https://jsonplaceholder.typicode.com/posts`,
    {
      method: "POST",
      body: JSON.stringify({ title: "New Post Title", body: "..." }),
    },
  );
  if (!result.ok) {
    console.log("Create - Error Caught : ", result.errorMessage);
    return;
  }

  console.log("Create Post Title : ", result.data);
}

createPost();
// async function fetchPosts() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts", {method : "POST", body : JSON.stringify(post)});
//   const data = (await response.json()) as Post[];
//   console.log("Data : ", data.length);
// }

// fetchPosts();
