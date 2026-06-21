// 本地 embedding(transformers.js / ONNX)——无需 key、不外传、纯本机。
// 多语言对称模型 paraphrase-multilingual-MiniLM-L12-v2(中英都行)。
// 首次启动会自动下载量化模型(~118MB)到 ./.cache,之后离线可用。
//
// 暴露:
//   localEmbedBatch(texts) => Promise<number[][]>
//   localEmbedOne(text)    => Promise<number[]>
//   warmup()               => Promise<number>   // 维度,失败抛错

import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MODEL = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2';
const HERE = dirname(fileURLToPath(import.meta.url));
let _extractor = null;

async function extractor() {
  if (_extractor) return _extractor;
  const { pipeline, env } = await import('@huggingface/transformers');
  // 本地优先:若 ./models 已有就直接加载;否则允许首次远程下载到 ./.cache。
  env.allowRemoteModels = true;
  env.localModelPath = join(HERE, 'models');
  env.cacheDir = join(HERE, '.cache');
  _extractor = await pipeline('feature-extraction', MODEL, { dtype: 'q8' });
  return _extractor;
}

export async function localEmbedBatch(texts) {
  if (!texts || texts.length === 0) return [];
  const ex = await extractor();
  const out = await ex(texts, { pooling: 'mean', normalize: true });
  return out.tolist();
}

export async function localEmbedOne(text) {
  const [v] = await localEmbedBatch([text]);
  return v;
}

export async function warmup() {
  const [v] = await localEmbedBatch(['你好，测试一下']);
  return v.length;
}
