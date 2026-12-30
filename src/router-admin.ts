import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

/** Restaurant */
routerAdmin.get("/", restaurantController.goHome);

routerAdmin
  .get("/login", restaurantController.getLogin)
  .post("/login", restaurantController.processLogin);

routerAdmin
  .get("/signup", restaurantController.getSignup)
  .post("/signup", restaurantController.processSignup);

/** Product */
/** User */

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
