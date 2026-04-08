import express from "express";

const app = express();

// ADD GLOBAL MIDDLEWARE PARSING DATA CUSOM.
app.use((req, res, next) => {
  console.log(req.headers);

  req.on("data", (chunk) => {
    const reqBody = JSON.parse(chunk.toString());
    req.body = reqBody;
    next();
  });
});

// ADD GLOBAL MIDDLEWARE FOR FOR PARSING DATA THROUGH EXPRESSJS METHODS.
// app.use(express.json());

app.get("/", (req, res) => {
  res.end("server started.");
});

app.get("/users", (req, res) => {
  console.log(req.url);
  console.log(req.route.path);
  res.end("get all users.");
});
app.post("/users", (req, res) => {
  console.log(req.body);
  res.end("data sends in DB successFully..");
});

app.listen(3000, () => {
  console.log(`app is running at http://localhost:3000`);
});
