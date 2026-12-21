import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
 root: "frontend",
 plugins: [react(), tailwindcss()],
 server: {host:"127.0.0.1",port:5173,strictPort:true,proxy:{"/api":{target:"http://127.0.0.1:8000",timeout:0}}},
 build:{outDir:"dist",emptyOutDir:true,rollupOptions:{output:{manualChunks:{charts:["recharts"],markdown:["react-markdown","remark-gfm"]}}}}
});
