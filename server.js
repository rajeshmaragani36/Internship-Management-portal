const express =
require("express");

const mongoose =
require("mongoose");

const cors =
require("cors");

const studentRoutes =
require(
  "./routes/studentRoutes"
);

const app =
express();

app.use(cors());

app.use(express.json());

mongoose
.connect(
  "mongodb://127.0.0.1:27017/internshipDB"
)
.then(() =>
  console.log(
    "MongoDB Connected"
  )
)
.catch((err) =>
  console.log(err)
);

app.get(
  "/",
  (req, res) => {

    res.json({
      message:
        "Internship Management API Running"
    });

  }
);

app.use(
  "/students",
  studentRoutes
);

const PORT = 5000;

app.listen(
  PORT,
  () => {

    console.log(
      `Server Running On Port ${PORT}`
    );

  }
);