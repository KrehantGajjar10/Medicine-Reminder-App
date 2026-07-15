import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  base: "/Medicine-Reminder-App/",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
      manifest: {
        name: "MediRemind Patient App",
        short_name: "MediRemind",
        description: "Smart Medicine Reminder and Medication Management System",
        theme_color: "#10b981",
        background_color: "#f8fafc",
        display: "standalone",
        icons: [
          {
            src: "https://api.iconify.design/lucide:activity.svg?color=%2310b981",
            sizes: "192x192",
            type: "image/svg+xml",
          },
          {
            src: "https://api.iconify.design/lucide:activity.svg?color=%2310b981",
            sizes: "512x512",
            type: "image/svg+xml",
          },
        ],
      },
    }),
  ],
});
