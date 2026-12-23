// OBJECT TRANSFORMATION HELPERS
interface User {
  id: string;
  name: string;
  email: string;
}

type CreateUserDto = Omit<User, "id">;

let newUser: CreateUserDto = {
  name: "John Doe",
  email: "john@test.com",
};

type UpdateUserDto = Partial<User>;

let updatedUserOne: UpdateUserDto = {
  name: "John Doe",
};
let updatedUserTwo: UpdateUserDto = {
  email: "jenny@test.com",
};

type ResponseUserDto = Pick<User, "name" | "email">;

let response: ResponseUserDto = {
  name: "",
  email: "",
};

type UserRoles = Record<"Admin" | "Editor", boolean>;
let role: UserRoles = {
  Admin: true,
  Editor: false,
};

// UNION & NONNULLABILITY HELPERS
type Status = "SUCCESS" | "PENDING" | "REJECTED" | null;

type ActiveStatus = Exclude<Status, "REJECTED" | null>;

let loginStatus: ActiveStatus = "PENDING";

type CleanStatus = NonNullable<Status>;

let logoutStatus: CleanStatus = "SUCCESS";

// FUNCTION AND ASYNC HELPERS

async function fetchUser(id: number, email: string) {
  return { id: 201, email: "john@test" };
}

type FetchUserParameter = Parameters<typeof fetchUser>;
let suppliedParameter: FetchUserParameter = [199, "jenny@test"];

type FetchUserReturned = ReturnType<typeof fetchUser>;
let userPromise: FetchUserReturned = new Promise((resolve) =>
  resolve({ id: 101, email: "monica@test" }),
);

type ResolvedUser = Awaited<FetchUserReturned>;
let data: ResolvedUser = { id: 201, email: "test@test.com" };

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

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function logUpperCase(input: unknown) {
  if (isString(input)) {
    console.log("UpperCase : ", input.toUpperCase());
  }
  throw new Error("Not a String");
}

logUpperCase(201);

interface UserProfile {
  id: string;
  name: string;
}

interface ApiError {
  message: string;
  code: number;
}

function isApiError(resp: unknown): resp is ApiError {
  return (
    typeof resp === "object" &&
    resp !== null &&
    "message" in resp &&
    typeof (resp as ApiError).message === "string"
  );
}

function handleResponse(response: UserProfile | ApiError) {
  if (isApiError(response)) {
    throw new Error("API response Error caught : " + response.message);
  } else {
    console.log("Welcome ", response.name);
  }
}
