import bcrypt from "bcrypt";

export const userData = {
  users: [
    {
      name: "John",
      email: "admin@example.com",
      password: bcrypt.hashSync("password123", 10),
      role: "admin",
    },
    {
      name: "Jane",
      email: "user@example.com",
      password: bcrypt.hashSync("password123", 10),
      role: "user",
    },
  ],
};
