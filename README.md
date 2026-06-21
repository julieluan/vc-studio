# VC 盘问台 (vc-studio)

跟 **20 位顶级 VC 的公开发言分身**聊你的产品——看他们会怎么质疑、在意什么、会不会感兴趣。
盘完一场,一键出「投资接受度报告」(会/不会/观望 + 他原话证据 + 他下一步一定会追问什么)。

> ⚠️ 这些分身是**基于公开文章蒸馏的风格化模仿**,**不是真人、绝不点名**,只复述能溯源到
> 公开语料的立场。它给的是「这个 VC 的公开判断镜头」,**不是真实尽调、不构成投资意见**。
> 「台上的他会怎么公开站队」≠「私下会不会真给你打钱」。

## 跑起来(clone 即用)

```bash
npm install                 # 装 zod + 本地检索模型库
cp .env.example .env        # 然后二选一填好基座(见下)
npm start                   # → http://localhost:5876
```

**LLM 基座二选一(server 自动探测):**
- **A. Anthropic API**(推荐):在 `.env` 填 `ANTHROPIC_API_KEY=sk-ant-...`。
- **B. 本机 Claude Code**:不填 key,装好 [Claude Code](https://claude.com/claude-code) 并登录过,server 自动回退用本机 `claude` CLI。

首次启动会自动下载一个 ~118MB 的本地检索模型(`./.cache`,之后离线)。下不动也能跑,只是检索退化成词面匹配、效果差些。

## 名册(代号 · 回测加权命中率)

回测 = 用蒸馏时封存的考题(分身没见过的真人公开发言)真验真:

| 强(≥83%) | 中(67–75%) | 偏弱(≤58%) |
|---|---|---|
| 数据(Tunguz)92 · 玩具(Dixon)83 · 护城河(Elad Gil)83 · 卖活(Tavel)83 · 过亿(Lemkin)83 | 复利(Altman)75 · 逆向(Thiel)75 · 冷启动(Andrew Chen)67 · 丰裕(Khosla)67 · 大游戏(Packy)67 | 出门(Steve Blank)58 · 先给(Brad Feld)58 · 幂律(Neumann)50 · 两边桌(Suster)33 |

另含早期蒸的 6 位(日更/泼冷水/随笔派/杠杆/乐观派/硬仗)。偏弱的几位语料较薄,聊时多打折。

## 怎么用

1. 左栏选一个 VC → 像聊天一样把你的产品讲给他,他会用自己的框架质疑(Tunguz 揪 churn、两边桌问 product-founder fit、丰裕问是不是 near-free 大市场、过亿问你 ARR 阶段和 VP Sales…)。
2. 输入栏左侧可设「语域 / 身份」;聊几轮后点「收场报告」出投资接受度判定。
3. 每条回复带 AI-tell / voice / grounding 体检,ⓘ 看分身披露,▤ 看八层结构。

## ⚠️ 公开发布前必做(法律 / 版权)

本仓现在适合**内部 / 研究**使用。若要 push 成 public 项目,先处理:
1. **版权**:`personas/*.json` 的 `public_corpus_refs` 含逐字原文引文 → 公开前应弱化成
   「转述的立场摘要」(去名已做,但匿名 ≠ 解决版权;版权保护的是文字本身)。
2. **免责**:加重 disclaimer(parody/research、非本人、不构成投资建议)。
3. 走一轮法律 / 名誉(right of publicity)审查——这是「可识别地模仿在世真人 + 暗示是否投资」的灰区。

## 结构

```
server.mjs            # 零依赖 http server;LLM 基座 API/CLI 自动探测
local-embedder.mjs    # 本地语义检索(transformers.js,首次自动下模型)
personas/             # 20 个去名 VC 分身(public_figure_grounded)
vendor/persona/       # 蒸馏/角色扮演产线件(buildRoleplaySystemPrompt / RAG / 体检)
public/               # 前端(零依赖)
```
