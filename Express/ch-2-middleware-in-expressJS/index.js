console.log("middleware in ExpressJS");
import express from "express";

const app = express();

app.get(
  "/",
  (req, res, next) => {
    console.log("Request Handler middlewre - 1");
    res.write("server is rinning - 1");
    next();
  },
  (req, res) => {
    console.log("Request Handler middlewre - 2");
    res.end("server is rinning - 2");
  },
);

app.listen(3000, () => {
  console.log(`app is running a http://localhost:3000`);
});
