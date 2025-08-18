// eslint.config.js

import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

// 1. Import các cấu hình của Prettier
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default tseslint.config(
    // Cấu hình gốc của bạn
    js.configs.recommended,
    ...tseslint.configs.recommended,

    // Cấu hình tùy chỉnh của bạn
    {
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
        rules: {
            // Bạn có thể giữ các quy tắc chất lượng code ở đây
            "no-unused-vars": ["error", { args: "none" }],
        },
    },

    // 2. Tích hợp Prettier
    {
        plugins: {
            // Thêm plugin Prettier
            prettier: prettierPlugin,
        },
        rules: {
            // Bật quy tắc của Prettier
            "prettier/prettier": [
                "warn", // Báo lỗi là 'warn' thay vì 'error' để không dừng build
                {
                    // Sử dụng các quy tắc từ file .prettierrc.json của bạn
                },
            ],

            // Tắt các quy tắc xung đột
            ...prettierConfig.rules,
        },
    },
);
