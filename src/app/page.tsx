import fs from "fs";
import path from "path";
import { Article } from "@/components/Article";

export default function Home() {
  const markdown = fs.readFileSync(
    path.join(process.cwd(), "content.md"),
    "utf-8"
  );

  return <Article markdown={markdown} />;
}
