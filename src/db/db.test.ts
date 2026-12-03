import { user } from "@/schemas/db.schema";
import type { User } from "@/types/db";
import { hashSync } from "bcrypt";
import { randomUUIDv7 } from "bun";
import { expect, test } from "bun:test";
import { deleteUser, getUser, getUserId, insertUser, updateUser } from ".";

test("Database wrapper functions", async () => {
  const exampleUser: User = user.parse({
    id: randomUUIDv7(),
    email: "test@email.com",
    username: "coolguy",
    password_hash: hashSync("password", 12),
    created_at: new Date(Date.now()),
  });

  await insertUser(exampleUser);

  expect((await getUser({ email: exampleUser.email }))?.id).toBe(
    exampleUser.id,
  );

  expect((await getUser({ id: exampleUser.id }))?.id).toBe(exampleUser.id);

  expect((await getUser({ username: exampleUser.username }))?.id).toBe(
    exampleUser.id,
  );

  expect(await getUserId({ username: exampleUser.username })).toBe(
    exampleUser.id,
  );

  await updateUser(exampleUser.id, { username: exampleUser.username + "2" });

  expect((await getUser({ id: exampleUser.id }))?.username).toBe(
    exampleUser.username + "2",
  );

  await deleteUser(exampleUser.id);

  expect((await getUser({ id: exampleUser.id }))?.id).toBeUndefined();
});
