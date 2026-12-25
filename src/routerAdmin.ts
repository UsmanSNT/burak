import express from "express";
const routerAdmin = express.Router();
import resturnatController from "./controllers/resturnat.controller ";

routerAdmin.get("/", resturnatController.goHome);

routerAdmin.get("/login", resturnatController.getLogin);

routerAdmin.get("/signup", resturnatController.getSignup);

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
