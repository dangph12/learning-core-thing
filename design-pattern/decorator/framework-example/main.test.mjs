import "reflect-metadata";
import assert from "node:assert/strict";
import test from "node:test";
import { UserController } from "./main.ts";

test("NestJS decorators attach route metadata and method returns user text", () => {
  const controller = new UserController();

  assert.equal(controller.getUser("42"), "User with ID: 42");
  assert.equal(Reflect.getMetadata("path", UserController), "users");
  assert.equal(Reflect.getMetadata("path", controller.getUser), ":id");
});
