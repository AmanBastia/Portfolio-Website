import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "gsap/SplitText": path.resolve(
        __dirname,
        "node_modules/gsap/SplitText.js"
      ),
      "gsap/ScrollSmoother": path.resolve(
        __dirname,
        "node_modules/gsap/ScrollSmoother.js"
      ),
      "gsap/react": path.resolve(__dirname, "src/lib/gsap-react.ts"),
    },
  },
});
