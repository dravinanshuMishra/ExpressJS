import express from "express";

const app = express();
const port = 4000;

// SERVE STATIC FILES.
// app.use(express.static("public"));

app.get("/", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ message: "Hello World!" }));
});

app.get("/users", (req, res) => {
  res.status(200).json({ message: "Hello Users !!" });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
