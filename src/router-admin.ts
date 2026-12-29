import express from "express";
const routerAdmin = express.Router();
import resturnatController from "./controllers/resturnat.controller ";
// Restaurant
routerAdmin.get("/", resturnatController.goHome);

routerAdmin
  .get("/login", resturnatController.getLogin)
  .post("/login", resturnatController.processLogin);

routerAdmin
  .get("/signup", resturnatController.getSignup)
  .post("/signup", resturnatController.processSignup);
// Product
// User

export default routerAdmin;

// import express, { Request, Response } from "express";
// const router = express.Router();

// router.get("/", (req: Request, res: Response) => {
//   res.send("Home Page");
// });

// router.get("/login", (req: Request, res: Response) => {
//   res.send("Login Page");
// });

// router.get("/signup", (req: Request, res: Response) => {
//   res.send("Signup Page");
// });

// export default router;
