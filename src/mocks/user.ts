import { User } from "@/types";

const BASE_USER: User = {
  id: "507f1f77bcf86cd799439011",
  firstName: "Test",
  lastName: "User",
  gender: "M",
  email: "user@example.com",
  subscriptions: [],
};

export const USER_WITH_ONE_SUBSCRIPTION: User = {
  ...BASE_USER,
  subscriptions: ["RIGHT_1"],
};

export const USER_WITHOUT_SUBSCRIPTION: User = {
  ...BASE_USER,
  subscriptions: [],
};

export const USER_WITH_MULTIPLE_SUBSCRIPTION: User = {
  ...BASE_USER,
  subscriptions: ["RIGHT_1", "RIGHT_2"],
};
