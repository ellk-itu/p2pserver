import type { User } from "@/types/db";
import { type Statement } from "better-sqlite3";
import { getStatement } from "./statements";

export const insertUser = async (user: User) => {
  (await getStatement("insertUser"))?.run({
    ...user,
    createdAt: user.created_at.toISOString(),
  });
};

export const getUser = async (identifier: {
  id?: string;
  username?: string;
  email?: string;
}): Promise<User | undefined> => {
  const { id, username, email } = identifier;

  const chosenIdentifierName =
    (id && "Id") || (username && "Username") || (email && "Email");

  if (!id && !email && !username) {
    throw new Error("No identifier defined");
  }

  const stmt = (await getStatement(
    "getUserBy" + chosenIdentifierName,
  )) as Statement<
    {
      id?: string;
      username?: string;
      email?: string;
    },
    User
  >;

  const user: User | undefined = stmt.get(identifier);

  if (!user) return undefined;

  return { ...user, created_at: new Date(user.created_at) };
};

export const getUserId = async (identifier: {
  email?: string;
  username?: string;
}) => {
  if (!identifier.email && !identifier.username) {
    throw new Error("No identifier defined");
  }

  const stmt = (await getStatement("getUserId")) as Statement<
    {
      username: string;
      email: string;
    },
    User
  >;

  return stmt.get({ email: "", username: "", ...identifier })?.id;
};

export const updateUser = async (
  id: string,
  fields: {
    username?: string;
    email?: string;
    password_hash?: string;
  },
): Promise<true> => {
  const user = await getUser({ id: id });

  if (!user) {
    throw new Error("Invalid Id");
  }

  const stmt = (await getStatement("updateUser")) as Statement<
    {
      username: string;
      email: string;
      password_hash: string;
      id: string;
    },
    User
  >;

  stmt.run({
    username: user.username,
    email: user.email,
    password_hash: user.password_hash,
    ...fields,
    id,
  });

  return true;
};

export const deleteUser = async (id: string) => {
  const stmt = (await getStatement("deleteUser")) as Statement<{ id: string }>;
  const result = stmt.run({ id });

  if (result.changes <= 0) {
    throw new Error("User id doesn't exist");
  }

  return true;
};
