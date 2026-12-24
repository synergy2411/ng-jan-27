// OBJECT TRANSFORMATION HELPERS
// interface User {
//   id: string;
//   name: string;
//   email: string;
// }

// type CreateUserDto = Omit<User, "id">;

// let newUser: CreateUserDto = {
//   name: "John Doe",
//   email: "john@test.com",
// };

// type UpdateUserDto = Partial<User>;

// let updatedUserOne: UpdateUserDto = {
//   name: "John Doe",
// };
// let updatedUserTwo: UpdateUserDto = {
//   email: "jenny@test.com",
// };

// type ResponseUserDto = Pick<User, "name" | "email">;

// let response: ResponseUserDto = {
//   name: "",
//   email: "",
// };

// type UserRoles = Record<"Admin" | "Editor", boolean>;
// let role: UserRoles = {
//   Admin: true,
//   Editor: false,
// };

// UNION & NONNULLABILITY HELPERS
// type Status = "SUCCESS" | "PENDING" | "REJECTED" | null;

// type ActiveStatus = Exclude<Status, "REJECTED" | null>;

// let loginStatus: ActiveStatus = "PENDING";

// type CleanStatus = NonNullable<Status>;

// let logoutStatus: CleanStatus = "SUCCESS";

// // FUNCTION AND ASYNC HELPERS

// async function fetchUser(id: number, email: string) {
//   return { id: 201, email: "john@test" };
// }

// type FetchUserParameter = Parameters<typeof fetchUser>;
// let suppliedParameter: FetchUserParameter = [199, "jenny@test"];

// type FetchUserReturned = ReturnType<typeof fetchUser>;
// let userPromise: FetchUserReturned = new Promise((resolve) =>
//   resolve({ id: 101, email: "monica@test" }),
// );

// type ResolvedUser = Awaited<FetchUserReturned>;
// let data: ResolvedUser = { id: 201, email: "test@test.com" };

// DISCRIMINATED UNION - Narrow-down type
// interface ApiResponse {
//     status: "pending" | "success" | "error",
//     response: string[],
//     errorMessage : string
// }

// type PendingStatus = {
//   status: "pending";
// };

// type SuccessStatus = {
//   status: "success";
//   data: string[];
// };

// type ErrorStatus = {
//   status: "error";
//   errorMessage: string;
// };

// type ResponseType = PendingStatus | SuccessStatus | ErrorStatus;

// function handleResponse(response: ResponseType) {
//   switch (response.status) {
//     case "pending":
//       return "Loading....";
//     case "success":
//       return `Data arrived with length : ${response.data.length}`;
//     case "error":
//       return `Error Caught with message : ${response.errorMessage}`;
//   }
// }

// CUSTOM PREDICATE - "Parameter is <SOMETHING>"

// function isString(value: unknown): value is string {
//   return typeof value === "string";
// }

// function logUpperCase(input: unknown) {
//   if (isString(input)) {
//     console.log("UpperCase : ", input.toUpperCase());
//   }
//   throw new Error("Not a String");
// }

// logUpperCase(201);

// interface UserProfile {
//   id: string;
//   name: string;
// }

// interface ApiError {
//   message: string;
//   code: number;
// }

// function isApiError(resp: unknown): resp is ApiError {
//   return (
//     typeof resp === "object" &&
//     resp !== null &&
//     "message" in resp &&
//     "code" in resp &&
//     typeof (resp as ApiError).message === "string"
//   );
// }

// function handleResponse(response: UserProfile | ApiError) {
//     if (isApiError(response)) {
//       console.log("Code : ", response.code)
//     throw new Error("API response Error caught : " + response.message);
//   } else {
//     console.log("Welcome ", response.name);
//   }
// }

// CLASSES IN TYPESCRIPT

class Person {
  private name: string;
  constructor(name: string) {
    this.name = name;
  }
  protected getDetails() {
    return this.name;
  }
}

class Student extends Person {
  //   private studId: number;
  private _enrolledIn: string = "";
  private static numOfEnrollment = 0;
  readonly courseName = "Angular";

  constructor(
    private studId: number,
    name: string,
  ) {
    super(name);
    // this.studId = id;
    Student.numOfEnrollment += 1;
  }

  get enrolledIn() {
    return this._enrolledIn;
  }

  set enrolledIn(value: string) {
    this._enrolledIn = value;
  }

  getDetails() {
    return `Student ID : ${this.studId}
        Student Name : ${super.getDetails()}
        Enrolled In : ${this.enrolledIn}
        Enrollment Number : #${Student.numOfEnrollment}
        `;
  }
}

let monica = new Student(199, "Monica Geller");
monica.enrolledIn = "Awesome Angular Course";

console.log(monica.getDetails());

console.log("Course Name : ", monica.courseName);

// monica.courseName = ""           // READ ONLY PROPERTY

abstract class Recipe {
  abstract prepare(): void;
  abstract cook(): void;
  abstract cleanUp(): void;

  execute() {
    this.prepare();
    this.cook();
    this.cleanUp();
  }
}

class Tea extends Recipe {
  prepare(): void {
    console.log("Take tea leafs and sugar");
  }
  cook(): void {
    console.log("boil the water");
  }
  cleanUp(): void {
    console.log("clean up the dishes");
  }
}

const t = new Tea();
t.execute();
