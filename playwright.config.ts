import { defineConfig } from "@playwright/test";
export default defineConfig({
 testDir:"tests",testMatch:"**/*.spec.ts",workers:1,timeout:480000,expect:{timeout:360000},
 use:{baseURL:process.env.APP_URL || "http://127.0.0.1:8000",viewport:{width:1360,height:875},launchOptions:{args:process.env.MIC_WAV?["--use-fake-ui-for-media-stream","--use-fake-device-for-media-stream","--use-file-for-fake-audio-capture="+process.env.MIC_WAV]:[],executablePath:process.env.CHROMIUM_PATH||undefined}}
});
