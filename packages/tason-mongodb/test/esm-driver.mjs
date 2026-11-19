/**
 * 真原生 Node ESM 冒烟:主入口的完整导入链。esm-driver-bson 只覆盖无相对导入的
 * bson-ns.js,曾因此漏掉 issue #1;此处另经裸导入 'tason' 顺带验证其 exports 解析。
 */
import assert from "node:assert/strict";
import TASON from "tason";
import { loadDefaultBson, registerMongoDBTypes } from "../lib/index.js";

// 值实例须来自 CJS bson(loadDefaultBson),与注册绑定的副本一致;
// `import { Long } from "bson"` 是另一份 ESM 副本,instanceof 不成立(见 esm-driver-bson)
const bson = loadDefaultBson();
const s = new TASON.Serializer({ indent: false });
registerMongoDBTypes(s.registry, { bson });

// bson Long 实例经扩展类型序列化,反序列化按默认策略拆箱为 bigint
const text = s.stringify(bson.Long.fromString("6571037680684232705"));
assert.equal(text.trim(), `Int64("6571037680684232705")`);
assert.equal(s.parse(text), 6571037680684232705n);

console.log("esm-driver: ok");
