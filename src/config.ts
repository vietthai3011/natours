import {resolvePath} from "./utils/pathUtils.js";

import dotenv from "dotenv";
import path from "path";

// 1. Xác định môi trường hiện tại, mặc định là 'development'
const NODE_ENV = process.env.NODE_ENV || "development";

console.log(`🚀 Running in ${NODE_ENV} mode.`);

const projectRoot = resolvePath(import.meta.url, "..");

// 3. Nạp file .env chung trước (nếu có)
dotenv.config({path: path.resolve(projectRoot, ".env")});

// 4. Nạp file .env cụ thể cho môi trường hiện tại.
// Các biến trong file này sẽ GHI ĐÈ lên các biến trong file .env chung.
const envFilePath = path.resolve(projectRoot, `.env.${NODE_ENV}`);
const result = dotenv.config({path: envFilePath});

if (result.error) {
    // Không cần báo lỗi nghiêm trọng nếu file .env.development không tồn tại,
    // nhưng nên cảnh báo.
    console.warn(`⚠️  Could not find ${envFilePath} file. Using default and .env variables only.`);
} else {
    console.log(`✅ Loaded environment variables from ${envFilePath}`);
}