// import { betterAuth } from "better-auth";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import { jwt } from "better-auth/plugins";
// import { MongoClient } from "mongodb";

// const client = new MongoClient(process.env.MONGODB_URI);
// export const db = client.db("fable");

// export const auth = betterAuth({
//   database: mongodbAdapter(db),
//   emailAndPassword: { enabled: true },
//   // socialProviders: {
//   //   google: {
//   //     clientId: process.env.GOOGLE_CLIENT_ID,
//   //     clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//   //   },
//   // },
//   // user: {
//   //   additionalFields: {
//   //     role: { type: "string", defaultValue: "user", input: false },
//   //     roleSelected: { type: "boolean", defaultValue: false, input: false },
//   //   },
//   // },
//   // plugins: [
//   //   jwt({
//   //     jwt: {
//   //       expirationTime: "7d",
//   //       definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }),
//   //     },
//   //   }),
//   // ],
// });

import { betterAuth } from "better-auth";

export const auth = betterAuth({
  //...other options
  emailAndPassword: { 
    enabled: true, 
  }, 
  // socialProviders: { 
  //   github: { 
  //     clientId: process.env.GITHUB_CLIENT_ID, 
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET, 
  //   }, 
  // }, 
});