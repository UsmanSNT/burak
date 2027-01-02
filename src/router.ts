import express from "express";
const router = express.Router();
import memberController from "./controllers/member.controller";

router.post("/login", memberController.login);
router.post("/signup", memberController.signup);

export default router;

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
