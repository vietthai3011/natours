// types/express.d.ts

declare namespace Express {
    export interface Request {
        requestTime?: string; // Hoặc bất kỳ kiểu dữ liệu nào bạn muốn, ví dụ: number, Date
    }
}