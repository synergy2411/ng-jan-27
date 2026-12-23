"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let newUser = {
    name: "John Doe",
    email: "john@test.com",
};
let updatedUserOne = {
    name: "John Doe",
};
let updatedUserTwo = {
    email: "jenny@test.com",
};
let response = {
    name: "",
    email: "",
};
let role = {
    Admin: true,
    Editor: false,
};
let loginStatus = "PENDING";
let logoutStatus = "SUCCESS";
// FUNCTION AND ASYNC HELPERS
async function fetchUser(id, email) {
    return { id: 201, email: "john@test" };
}
let suppliedParameter = [199, "jenny@test"];
let userPromise = new Promise((resolve) => resolve({ id: 101, email: "monica@test" }));
let data = { id: 201, email: "test@test.com" };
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
//     typeof (resp as ApiError).message === "string"
//   );
// }
// function handleResponse(response: UserProfile | ApiError) {
//   if (isApiError(response)) {
//     throw new Error("API response Error caught : " + response.message);
//   } else {
//     console.log("Welcome ", response.name);
//   }
// }
// CLASSES IN TYPESCRIPT
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    getDetails() {
        return this.name;
    }
}
class Student extends Person {
    studId;
    //   private studId: number;
    _enrolledIn = "";
    static numOfEnrollment = 0;
    constructor(studId, name) {
        super(name);
        this.studId = studId;
        // this.studId = id;
        Student.numOfEnrollment += 1;
    }
    get enrolledIn() {
        return this._enrolledIn;
    }
    set enrolledIn(value) {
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
class Recipe {
    execute() {
        this.prepare();
        this.cook();
        this.cleanUp();
    }
}
class Tea extends Recipe {
    prepare() {
        console.log("Take tea leafs and sugar");
    }
    cook() {
        console.log("boil the water");
    }
    cleanUp() {
        console.log("clean up the dishes");
    }
}
const t = new Tea();
t.execute();
//# sourceMappingURL=index.js.map