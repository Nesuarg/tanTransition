// app.config.ts
import { defineConfig } from "@tanstack/start/config";
import react from "@vitejs/plugin-react";
var app_config_default = defineConfig({
  vite: {
    plugins: [react()]
  },
  server: {
    preset: "node-server"
  }
});
export {
  app_config_default as default
};
