import fs from "fs";
import path from "path";
import { Article } from "@/components/Article";

export default function Home() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content.html"),
    "utf-8"
  );

  return <Article html={html} />;
}
