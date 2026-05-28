import express from "express";
import { rateLimit } from "express-rate-limit";
import { customRateLimit } from "../utils/customRateLimit.js";
const authRouter = express.Router();

authRouter.post("/login", (req: express.Request, res: express.Response) => {});

const limiter = customRateLimit({});
authRouter.post(
  "/register",
  limiter,
  (req: express.Request, res: express.Response) => {
    console.log("register route hit");
    res.status(200).json({ message: "register route hit" });
    //rate limit on ip, email, and bot limiting.
    //parse data.
    //ensure only required data is sent.
    //validate email and password against  schema
    //sanitize  data. ensir
    //verify if email is already in db
    //if email is already in db. return error message. else continue
    //store user to db. with pending verification status. along email token and expiration.
    //send email verification token: code or link. append token to link.
    //if email fails retry.
    //log data.

    //check if it exists
    // yes: return already exists
    //no: skip
    //store user to db
    //check if email is valid email
    // the contine button is request email verifcation token.

    //send email verification
    //embed email token once in the form.
    //navigate to verify screen
  },
);

// router.post("verify-email", (req, res) => {
//         //verify email
//                 //if token expired. ask to request new token
//                 //else. skip
//         //if ttoken is not expired. verify and navigate to

// });

export default authRouter;
