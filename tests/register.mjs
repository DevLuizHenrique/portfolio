// Resolve o alias "@/" e transpila com o TypeScript do projeto: o type stripping nativo não aceita JSX nem parameter properties.
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// os testes cobrem o padrão da URL do site, então não podem herdar o ambiente
delete process.env.NEXT_PUBLIC_SITE_URL;
delete process.env.VERCEL_PROJECT_PRODUCTION_URL;

const SRC = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    const local = specifier.startsWith("@/") || (specifier.startsWith(".") && context.parentURL?.startsWith(SRC.href));
    if (!local) return nextResolve(specifier === "next/link" ? "next/link.js" : specifier, context);

    const base = specifier.startsWith("@/") ? new URL(specifier.slice(2), SRC) : new URL(specifier, context.parentURL);
    const file = [".ts", ".tsx", "/index.ts"].map((ext) => new URL(base.href + ext)).find((url) => existsSync(url));
    return file ? { url: file.href, shortCircuit: true } : nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (!/\.tsx?$/.test(url)) return nextLoad(url, context);

    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
      fileName: fileURLToPath(url),
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, inlineSourceMap: true },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});
