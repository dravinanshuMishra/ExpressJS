console.log("ExpressJS Learning...!!");
import express from "express";

const app = express();
const port = 3000;

// disabled. response header disable
app.disable("x-powered-by");
app.disable("etag");


app.get("/", (req, res) => {
    // res.end("server started");
    res.send("server started ❤️");
})

app.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`);
})