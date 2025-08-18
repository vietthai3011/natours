import express from "express";
import morgan from "morgan";
import { router as tourRouter } from "./routes/tourRouter.js";
import { router as userRouter } from "./routes/userRouter.js";
import { resolvePath } from "./utils/pathUtils.js";

const app = express();
const API_PREFIX = process.env.API_PREFIX;

console.log(API_PREFIX);
const staticPath = resolvePath(import.meta.url, "../public");

if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

app.use(express.json());
app.use(express.static(staticPath));

app.use((_, _2, next) => {
    console.log("Hello from middleware 🤩 👋 😛.");
    next();
});

app.use((req, _, next) => {
    req.requestTime = new Date().toISOString();
    next();
});

// Tạo một router cha để xử lý tiền tố API
const apiRoute = express.Router();
apiRoute.use("/users", userRouter);
apiRoute.use("/tours", tourRouter);

// Gắn router cha vào ứng dụng chính với tiền tố
app.use(API_PREFIX!, apiRoute);

export default app;
