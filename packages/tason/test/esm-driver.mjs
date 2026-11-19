/**
 * 真原生 Node ESM 冒烟:不经 jest / tsx / 打包器,由 Node 严格解析器直接加载构建产物。
 * lib/ 一旦回归出无扩展名相对导入或目录导入,此处立即 ERR_MODULE_NOT_FOUND(issue #1)。
 */
import assert from "node:assert/strict";
import TASON from "../lib/index.js";
import { parseSyntax, formatTASON } from "../lib/syntax/index.js";

// 主入口:序列化 / 反序列化往返,覆盖内置类型与 ANTLR 生成物的整条导入链
const value = { id: 6571037680684232705n, when: new Date("2026-01-01T00:00:00Z"), name: "测试" };
const back = TASON.parse(TASON.stringify(value));
assert.equal(back.id, 6571037680684232705n);
assert.ok(back.when instanceof Date);
assert.equal(back.name, "测试");

// tason/syntax 子入口
const parsed = parseSyntax(`{a:1}`);
assert.deepEqual(parsed.diagnostics, []);
assert.equal(parsed.ast?.type, "ObjectExpression");
assert.equal(formatTASON(`{a:1}`).text, `{ a: 1 }\n`);

console.log("esm-driver: ok");
