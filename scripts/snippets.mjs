// Build copyable TSX from the nodes the lab actually renders. Follow symbol
// references so a snippet never pulls in all the other demos on its page.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import assert from "node:assert/strict"
import ts from "typescript"
import { format } from "prettier"

const root = "components/lab"
const read = (path) => readFileSync(root + "/" + path, "utf8")
const dir = "public/snippets"
mkdirSync(dir, { recursive: true })
const helpers = {
  "use-preview-form": read("use-preview-form.ts"),
  "example-image": read("example-image.ts"),
  "lab-markdown": read("lab-markdown.tsx"),
  "state-table": read("state-table.tsx").replace(
    'import s from "./state-table.module.css"',
    `const s = {
    states: "w-full text-sm [&_th]:p-2 [&_td]:p-2 [&_tr]:border-b",
    fields: "grid gap-4",
    legend: "hidden sm:grid sm:grid-cols-3",
    pair: "grid items-start gap-3 sm:grid-cols-3",
  }`
  ),
  demo: `function Case({children,label,className}: {children: React.ReactNode; label: string; className?: string}) {
    return <div className={className}><div className="flex flex-col items-start gap-2">{children}<span className="text-xs text-muted-foreground">{label}</span></div></div>
  }`,
}

function parse(file, source) {
  return ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
}

function attr(node, key) {
  return node.openingElement.attributes.properties.find(
    (a) => a.name?.text === key
  )?.initializer?.text
}

// Pinned popups are a lab inspection aid. Keep the ordinary uncontrolled
// version of their children, and inline local helpers used by real examples.
function prepare(file) {
  let text = read("demos/" + file)
    .replace(/<Pinned>\s*\{\(pin\) => \(/g, "<>")
    .replace(/\)\}\s*<\/Pinned>/g, "</>")
    .replace(
      /\{\.\.\.pin\}|open=\{pin.open\}|\{\.\.\.\(i === 0 \? pin : \{\}\)\}|value=\{pinValue\(pin, "[^"]+"\)\}|\{\.\.\.pinValue\(pin, "[^"]+"\)\}/g,
      ""
    )
    .replace(/in-data-room:[\w.-]+/g, "")
    .replaceAll('"/lab/art/', '"https://ui.bridger.to/lab/art/')
  const imports = new Set()
  let extra = ""
  for (const n of parse(file, text).statements) {
    if (!ts.isImportDeclaration(n)) continue
    const mod = n.moduleSpecifier.text
    if (mod.startsWith("../")) {
      const name = mod.slice(3)
      assert(name === "pin" || helpers[name], mod)
      extra += "\n" + (helpers[name] || "")
    }
  }
  text =
    extra.replaceAll('"/lab/art/', '"https://ui.bridger.to/lab/art/') +
    "\n" +
    text
  const body = []
  for (const n of parse(file, text).statements) {
    if (ts.isImportDeclaration(n)) {
      if (!n.moduleSpecifier.text.startsWith("../")) imports.add(n.getText())
    } else if (!ts.isExpressionStatement(n)) body.push(n.getText())
  }
  const src = parse(file, [...imports, ...body].join("\n"))
  assert(!src.parseDiagnostics.length, file + " parse error")
  return src
}

function examples(src) {
  const program = ts.createProgram(
    [src.fileName],
    { noResolve: true, noLib: true, jsx: ts.JsxEmit.ReactJSX },
    {
      ...ts.createCompilerHost({}),
      getSourceFile: (name) => (name === src.fileName ? src : undefined),
    }
  )
  const checker = program.getTypeChecker()
  const fn = src.statements.find(
    (n) =>
      ts.isFunctionDeclaration(n) &&
      n.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)
  )
  const local = fn.body.statements.filter((n) => !ts.isReturnStatement(n))
  const results = []
  function sample(title, content, layout) {
    const needed = new Set()
    const images = new Set()
    let dynamicImage = false
    function visit(n) {
      if (ts.isPropertyAccessExpression(n) && n.expression.getText() === "art")
        images.add(n.name.text)
      if (ts.isElementAccessExpression(n) && n.expression.getText() === "art")
        dynamicImage = true
      if (ts.isIdentifier(n)) {
        const symbol = ts.isShorthandPropertyAssignment(n.parent)
          ? checker.getShorthandAssignmentValueSymbol(n.parent)
          : checker.getSymbolAtLocation(n)
        for (let d of symbol?.declarations || []) {
          while (
            d.parent !== src &&
            d.parent !== fn.body &&
            !ts.isImportSpecifier(d) &&
            !ts.isImportClause(d) &&
            !ts.isNamespaceImport(d)
          )
            d = d.parent
          if (d === fn || ts.isReturnStatement(d) || needed.has(d)) continue
          needed.add(d)
          if (
            !ts.isImportSpecifier(d) &&
            !ts.isImportClause(d) &&
            !ts.isNamespaceImport(d)
          )
            visit(d)
        }
      }
      ts.forEachChild(n, visit)
    }
    for (const n of content) visit(n)
    for (const n of local)
      if (ts.isExpressionStatement(n)) {
        needed.add(n)
        visit(n)
      }
    const lines = ['"use client"']
    for (const n of src.statements.filter(ts.isImportDeclaration)) {
      const clause = n.importClause
      const bindings = clause.namedBindings
      const parts = []
      if (needed.has(clause)) parts.push(clause.name.text)
      if (bindings && ts.isNamespaceImport(bindings)) {
        if (needed.has(bindings)) parts.push(bindings.getText())
      } else {
        const items = bindings?.elements.filter((e) => needed.has(e)) ?? []
        if (items.length)
          parts.push("{" + items.map((i) => i.getText()).join(",") + "}")
      }
      if (parts.length)
        lines.push(
          "import " +
            (clause.isTypeOnly ? "type " : "") +
            parts.join(",") +
            " from " +
            n.moduleSpecifier.getText()
        )
    }
    for (const n of src.statements) {
      if (!needed.has(n)) continue
      const declaration =
        ts.isVariableStatement(n) && n.declarationList.declarations[0]
      if (
        declaration &&
        declaration.name.getText() === "art" &&
        images.size &&
        !dynamicImage
      ) {
        const subset = declaration.initializer.expression.properties.filter(
          (p) => images.has(p.name.text)
        )
        lines.push(
          "const art = {" +
            subset.map((p) => p.getText()).join(",") +
            "} as const"
        )
      } else lines.push(n.getText().replace(/^export /, ""))
    }
    const elements = content.filter((n) => !ts.isJsxText(n) || n.text.trim())
    let jsx = elements.map((c) => c.getText()).join("\n")
    if (elements.length > 1 || ts.isJsxExpression(elements[0])) {
      const style =
        layout === "stack" ? "grid gap-6" : "flex flex-wrap items-start gap-4"
      jsx = '<div className="' + style + '">' + jsx + "</div>"
    }
    const setup = local
      .filter((n) => needed.has(n))
      .map((n) => n.getText())
      .join("\n")
    lines.push(
      "export default function " +
        fn.name.text +
        "(){\n" +
        setup +
        "\nreturn (" +
        jsx +
        ")\n}"
    )
    const code = lines
      .join("\n\n")
      .replace(/<div className="">\s*<>((?:.|\n)*?)<\/>\s*<\/div>/g, "<>$1</>")
    const parts = [...code.matchAll(/from "@\/components\/ui\/([\w-]+)"/g)].map(
      ([, part]) => part
    )
    if (parts.includes("toast") && !parts.includes("overlay-host"))
      parts.push("overlay-host")
    assert(
      !results.some((s) => s.title === title),
      src.fileName + " duplicate " + title
    )
    results.push({ title, code, parts })
  }
  function find(n) {
    if (ts.isJsxElement(n)) {
      const tag = n.openingElement.tagName.getText()
      if (
        tag === "Pattern" ||
        (tag === "Demo" && attr(n, "layout") !== "patterns")
      ) {
        const title = attr(n, "title")
        assert(title, src.fileName + " needs a static title")
        sample(title, n.children, attr(n, "layout"))
        return
      }
    }
    ts.forEachChild(n, find)
  }
  find(fn)
  return results
}

let count = 0
for (const file of readdirSync(root + "/demos").filter((f) =>
  f.endsWith(".tsx")
)) {
  // A page that fills the window, like chat, has no specimens to copy.
  if (!read("demos/" + file).includes("<Demo")) {
    writeFileSync(dir + "/" + file.replace(/\.tsx$/, ".json"), "[]")
    continue
  }
  const samples = examples(prepare(file))
  assert.equal(samples[0]?.title, "Example", file)
  for (const sample of samples) {
    sample.code = await format(sample.code, {
      parser: "typescript",
      semi: false,
      trailingComma: "es5",
    })
    count++
  }
  writeFileSync(
    dir + "/" + file.replace(/\.tsx$/, ".json"),
    JSON.stringify(samples)
  )
}
console.log("Generated " + count + " copyable samples")
