import { test as base, expect } from "@playwright/test";

type Fixtures = {
  email: string;
  password: string;
  baseUrl: string;
};

export const test = base.extend<Fixtures>({
  email: async ({}, use) => {
    await use("admin@chairlyo.com");
  },

  password: async ({}, use) => {
    await use("adminpassword");
  },

  baseUrl: async ({}, use) => {
    await use("https://stage.chairlyo.com/login");
  },
});

export { expect };