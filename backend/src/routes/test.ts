import * as express from "express";
import { query, matchedData, validationResult } from "express-validator";
const router = express.Router();

router.get("/hello", query("person").notEmpty().escape(), (req, res) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    const data = matchedData(req);
    return res.send(`Hello, ${data.person}!`);
  }

  res.send({ errors: result.array() });
});

export default router;
