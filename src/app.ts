import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors";
import bodyParser from "body-parser";
import { prismaClient } from "./client/db/index.js";


export const initServer = async () => {
  const app = express();
    app.use(bodyParser.json());
    await prismaClient.user.create({
        data: {
            name: "nandalal",
            email: "shuklanandalal@gmail.com",
            profileImageUrl:"google.com"
        }
    })
    await prismaClient.user.create({
      data: {
        name: "John Doe",
        email: "john@example.com",
        profileImageUrl: "https://example.com/profile.jpg", // optional
      },
    });
  const graphqlServer = new ApolloServer({
    typeDefs: `type Query {
         sayHello: String
      }`,
    resolvers: {
      Query: {
        sayHello: () => "Hello, world!",
      },
    },
  });

  await graphqlServer.start();

  app.use("/graphql", cors(), express.json(), expressMiddleware(graphqlServer));

  return app;
};
