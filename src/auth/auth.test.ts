import { expect, test } from "bun:test";
import { login, registerUser } from ".";
import { randomUUIDv7 } from "bun";
import { deleteUser } from "@/db";

test("Get Token From Registered User", async () => {
  const user = {
    email: "api@test.com",
    username: "Hello",
    password: "password",
  };

  const res = await registerUser(user);

  expect(res.token).toBeString();

  console.log(res);

  expect(
    (
      await login({
        email: user.email,
        password: user.password,
      })
    ).token,
  ).toBeString();

  await deleteUser(res.user.id);
});
