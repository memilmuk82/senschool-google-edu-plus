import { access, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const requiredFiles = [
  "index.html",
  "404.html",
  "assets/css/app.css",
  "assets/js/content-data.js",
  "assets/js/app.js",
  "assets/images/qr/padlet.svg",
  "assets/images/qr/training-id-form.svg"
];
const htmlFiles = ["index.html", "404.html"];
const errors = [];

async function exists(relativePath) {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

for (const file of requiredFiles) {
  if (!(await exists(file))) {
    errors.push(`필수 파일이 없습니다: ${file}`);
  }
}

for (const htmlFile of htmlFiles) {
  if (!(await exists(htmlFile))) continue;

  const html = await readFile(path.join(root, htmlFile), "utf8");

  if (!/<html\b[^>]*\blang=["']ko["']/i.test(html)) {
    errors.push(`${htmlFile}: <html lang="ko">가 필요합니다.`);
  }

  if (/<script\b[^>]*\btype=["']module["']/i.test(html)) {
    errors.push(`${htmlFile}: 로컬 file:// 호환성을 위해 ES module script를 사용하지 마세요.`);
  }

  if (/<script\b[^>]*\bsrc=["']https?:\/\//i.test(html)) {
    errors.push(`${htmlFile}: 외부 런타임 JavaScript가 연결되어 있습니다.`);
  }

  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of linkTags) {
    if (/\brel=["'][^"']*stylesheet/i.test(tag) && /\bhref=["']https?:\/\//i.test(tag)) {
      errors.push(`${htmlFile}: 외부 런타임 스타일시트가 연결되어 있습니다.`);
    }
  }

  const rootAbsolute = /\b(?:src|href|poster|action)\s*=\s*["']\/(?!\/)/gi;
  if (rootAbsolute.test(html)) {
    errors.push(`${htmlFile}: GitHub Pages 프로젝트 경로에서 깨질 수 있는 루트 절대 경로가 있습니다.`);
  }

  const buttons = html.match(/<button\b[^>]*>/gi) ?? [];
  for (const button of buttons) {
    if (!/\btype=["']button["']/i.test(button)) {
      errors.push(`${htmlFile}: type="button"이 없는 button 요소가 있습니다.`);
      break;
    }
  }

  const referencePattern = /\b(?:src|href|poster)\s*=\s*["']([^"']+)["']/gi;
  for (const match of html.matchAll(referencePattern)) {
    const value = match[1].trim();
    if (
      !value ||
      value.startsWith("#") ||
      value.startsWith("//") ||
      /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value)
    ) {
      continue;
    }

    const cleanPath = value.split(/[?#]/, 1)[0];
    if (!cleanPath || cleanPath.endsWith("/")) continue;

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(cleanPath);
    } catch {
      errors.push(`${htmlFile}: URL 디코딩에 실패했습니다: ${value}`);
      continue;
    }

    const target = path.normalize(path.join(path.dirname(htmlFile), decodedPath));
    if (target.startsWith("..") || !(await exists(target))) {
      errors.push(`${htmlFile}: 참조한 로컬 파일을 찾을 수 없습니다: ${value}`);
    }
  }
}

for (const jsFile of ["assets/js/content-data.js", "assets/js/app.js"]) {
  if (!(await exists(jsFile))) continue;
  const source = await readFile(path.join(root, jsFile), "utf8");
  if (/\bfetch\s*\(\s*["'][^"']+\.json(?:[?#][^"']*)?["']/i.test(source)) {
    errors.push(`${jsFile}: file://에서 실패할 수 있는 로컬 JSON fetch가 있습니다.`);
  }
}

if (await exists("index.html")) {
  const indexHtml = await readFile(path.join(root, "index.html"), "utf8");
  const dataPosition = indexHtml.indexOf("./assets/js/content-data.js");
  const appPosition = indexHtml.indexOf("./assets/js/app.js");
  if (dataPosition < 0 || appPosition < 0 || dataPosition > appPosition) {
    errors.push("index.html: content-data.js를 app.js보다 먼저 일반 script로 연결해야 합니다.");
  }
}

if (errors.length > 0) {
  console.error("정적 검사 실패:\n");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("정적 검사 통과: 필수 파일, 상대 경로, 로컬 런타임 및 기본 HTML 규칙을 확인했습니다.");
}
