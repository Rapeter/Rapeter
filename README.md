### Kaizhong Wang (`Rapeter`)

**AI Application & Agent Engineer** · MIT @ University of Melbourne · Former AI Engineer Intern @ Rio Tinto  
Building tool-using AI agents, MCP integrations, and verifiable evaluation harnesses backed by production engineering.  
聚焦 AI Agent 应用工程、MCP 工具接入与确定性评测体系，注重清晰的系统边界与可验证交付。

[Homepage & Notes](https://rapeter.github.io/my_homepage/) · [Interactive Agent Demo](https://rapeter.github.io/my_homepage/lab/agent/) · [LinkedIn](https://www.linkedin.com/in/kaizhong-wang-9410b0288) · [Email](mailto:kaizhongw@student.unimelb.edu.au)

---

#### Selected Projects · 代表项目

- [**Market-Intelligence-Agent**](https://github.com/Rapeter/Market-Intelligence-Agent) *(TypeScript · Electron · Bun · Vite)* — Desktop business-research workbench built on Folio (co-developed with helsome): 6 research tasks, 3 retrieval strategies, source/conflict tracking, and a 24-case deterministic fixture eval & Electron E2E harness. *(企业竞品与行业研究桌面工作台，含证据冲突追踪与确定性评测集)*
- [**TinyCode**](https://github.com/Rapeter/TinyCode) *(TypeScript · MCP SDK · Zod · Vitest)* — Minimal coding-agent runtime with pure core/runtime boundaries, workspace path guard, permission gate, stdio MCP client, lazy skills, JSONL session persistence, and offline mock harness across 17 Vitest suites. *(极简编程 Agent 运行时，含权限闸门、MCP 接入与离线 Mock 闭环)*
- [**my_homepage**](https://github.com/Rapeter/my_homepage) ([Live](https://rapeter.github.io/my_homepage/) · [Agent Demo](https://rapeter.github.io/my_homepage/lab/agent/)) *(Vanilla JS · Node.js · GitHub Actions)* — Zero-dependency static site generator with local full-text search index and an interactive browser replay of agent tool-calling (normal, timeout-retry, step-limit). *(零依赖个人站点与浏览器端 Agent 工具调用交互演示)*

#### Merged Open Source Contributions · 已合入开源贡献

<!-- OSS_PRS:START -->
- [**alibaba/open-code-review#1531**](https://github.com/alibaba/open-code-review/pull/1531) *(Go · +228/-66 · 2026-11-05)* — `fix(llm): preserve explicit false stream override`
- [**langbot-app/LangBot#2559**](https://github.com/langbot-app/LangBot/pull/2559) *(TypeScript · +9/-0 · 2026-09-23)* — `fix(web): add storage analysis menu icon`
- [**1Panel-dev/MaxKB#7097**](https://github.com/1Panel-dev/MaxKB/pull/7097) *(Python · +34/-1 · 2026-09-20)* — `fix(xinference): support string reranker documents`
- [**helsome/folio#48**](https://github.com/helsome/folio/pull/48) *(TypeScript · +194/-35 · 2026-09-11)* — `fix(ui): harden persisted tool activity rendering`
<!-- OSS_PRS:END -->

#### Core Stack · 技术栈 *(verified in pinned repos & merged PRs)*

- **Agent & LLM Systems**: Tool calling, MCP (Model Context Protocol), permission gates, reusable skills/workflows, deterministic eval harnesses
- **Languages & Runtime**: TypeScript, Python, Go, Node.js, Bun, React, Electron, Vite
- **Testing & Delivery**: Vitest, Electron/Playwright E2E, Node.js built-in test runner, GitHub Actions CI/CD
