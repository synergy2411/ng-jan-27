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
