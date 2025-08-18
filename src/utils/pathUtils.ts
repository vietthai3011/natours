import path from "path";
import {fileURLToPath} from "url";

/**
 * Nhận vào đường dẫn tương đối (tính từ file caller),
 * và trả về absolute path.
 */
export function resolvePath(importMetaUrl: string, relativePath: string): string {
    const __filename = fileURLToPath(importMetaUrl);
    const __dirname = path.dirname(__filename);
    return path.join(__dirname, relativePath);
}
