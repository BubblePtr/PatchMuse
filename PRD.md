# PatchMuse PRD v1.0

产品名称：**PatchMuse**  
产品类型：AI 图片生成与编辑 SaaS  
核心定位：**通过对话生成图片，通过标注精修图片。**  
英文 Slogan：**Generate, mark, and refine images with AI.**  
中文 Slogan：**一句话生成图片，圈一下精准修改。**

---

# 1. 产品概述

## 1.1 产品背景

AI 生图工具已经较成熟，但大多数产品仍存在几个问题：

1. 一次性生成结果不可控。
2. 图片编辑流程割裂，需要在多个工具间切换。
3. 局部修改不够直观，用户很难告诉 AI “只改这里”。
4. Prompt 管理、版本历史、作品展示和复用能力不足。
5. 对普通用户来说，复杂参数和模型概念学习成本高。

**PatchMuse** 的目标是提供一个面向创作者、设计师、营销人员和电商用户的 AI 图片创作平台，让用户可以：

- 用 Chat 方式生成图片。
- 上传参考图或已有图片。
- 在图片上圈选区域、画 mask、添加 annotation。
- 通过自然语言精准修改局部区域。
- 保存生成历史和版本。
- 将优秀作品发布到 Showcase。
- 通过订阅或积分方式商业化使用。

---

# 2. 产品目标

## 2.1 核心目标

### MVP 阶段目标

1. 支持用户注册、登录、账户管理。
2. 支持 Chat 生图。
3. 支持图片生成任务排队和异步处理。
4. 支持图片历史管理。
5. 支持基础 Annotation 编辑，例如画笔 mask、矩形选区、文字指令。
6. 支持基于选区的图片编辑。
7. 支持 Showcase 公开展示。
8. 支持积分扣费和 Stripe 订阅。
9. 支持基础内容审核和风控。

## 2.2 商业目标

1. 将用户从“试用生成图片”转化为“持续编辑和管理图片资产”。
2. 通过 Pro 订阅和积分包实现收入。
3. 通过 Showcase 获得 SEO 和自然流量。
4. 建立用户生成内容库，提高复访和分享率。

---

# 3. 目标用户

## 3.1 核心用户画像

### 用户 A：独立创作者

- 需求：生成社交媒体配图、封面、头像、插画。
- 痛点：需要多轮调整，现有工具修改不精准。
- 价值：用 Chat 生成，再局部修改，提高成图效率。

### 用户 B：电商运营

- 需求：生成商品场景图、模特图、营销图。
- 痛点：拍摄成本高，图片批量制作耗时。
- 价值：上传商品图，通过提示词生成场景和背景。

### 用户 C：设计师/营销团队

- 需求：快速探索视觉方案、修改素材细节。
- 痛点：客户反馈通常是“把这里改一下”，传统流程慢。
- 价值：用 annotation 精准表达修改区域。

### 用户 D：普通 AI 图片用户

- 需求：简单生成图片，保存和分享作品。
- 痛点：不懂复杂参数。
- 价值：通过对话完成图片创作。

---

# 4. 产品定位

## 4.1 一句话定位

**PatchMuse 是一个通过对话和标注来生成、编辑、精修图片的 AI 创作平台。**

## 4.2 核心差异化

| 能力 | 传统生图工具 | PatchMuse |
|---|---|---|
| 生图方式 | 单次 Prompt | Chat 多轮生图 |
| 局部编辑 | 较弱 | Annotation + Prompt 精准编辑 |
| 图片资产 | 分散保存 | 项目化、会话化管理 |
| 版本管理 | 弱 | 支持版本历史 |
| 作品传播 | 依赖外部平台 | 内置 Showcase |
| 适用用户 | AI 玩家 | 创作者、设计师、电商、营销团队 |

---

# 5. 功能范围

## 5.1 MVP 必须包含

### P0 功能

1. 用户注册/登录。
2. Chat 生图。
3. 图片生成任务系统。
4. 图片存储与历史记录。
5. 基础图片编辑。
6. Annotation 编辑器。
7. 积分系统。
8. Showcase。
9. 管理后台基础审核。
10. 内容安全与限流。

### P1 功能

1. 图片版本历史。
2. Prompt 模板。
3. 图片收藏。
4. Showcase 点赞。
5. 图片公开/私有切换。
6. 用户个人主页。
7. 订阅套餐。
8. 批量生成。

### P2 功能

1. 团队协作。
2. 品牌素材库。
3. API 开放平台。
4. 自定义风格。
5. 高级角色一致性。
6. 模型微调或 LoRA 工作流。
7. 移动端 App。

---

# 6. 页面结构

```text
/                         首页
/pricing                  价格页
/showcase                 Showcase 列表
/showcase/:slug           Showcase 详情
/login                    登录
/signup                   注册

/app                      App 首页
/app/chat                 Chat 生图
/app/chat/:conversationId 会话详情
/app/images               图片库
/app/images/:imageId      图片详情
/app/edit/:imageId        图片编辑器
/app/projects             项目列表
/app/settings             用户设置
/app/billing              账单与积分

/admin                    管理后台
/admin/users              用户管理
/admin/jobs               任务管理
/admin/showcase           Showcase 审核
/admin/moderation         内容审核
```

---

# 7. 核心用户流程

## 7.1 Chat 生图流程

```text
用户登录
  ↓
进入 Chat 页面
  ↓
输入 Prompt
  ↓
选择尺寸、风格、数量
  ↓
系统检查积分和内容安全
  ↓
创建生成任务
  ↓
后台调用 GPT-Image-2
  ↓
图片生成完成
  ↓
保存到对象存储
  ↓
展示结果
  ↓
用户可继续追问、编辑、下载或发布 Showcase
```

## 7.2 Annotation 编辑流程

```text
用户打开一张图片
  ↓
点击 Edit
  ↓
进入 Canvas 编辑器
  ↓
用画笔/矩形/多边形圈选区域
  ↓
输入修改指令
  ↓
系统生成 mask 和 annotation JSON
  ↓
创建 edit job
  ↓
调用图片编辑接口
  ↓
生成新版本图片
  ↓
保存版本历史
```

## 7.3 Showcase 发布流程

```text
用户选择图片
  ↓
点击 Publish to Showcase
  ↓
填写标题、描述、标签
  ↓
选择是否公开 Prompt
  ↓
提交审核
  ↓
通过后进入公开 Showcase
```

---

# 8. 功能需求详情

---

## 8.1 用户系统

### 功能说明

用户可以通过邮箱、Google、GitHub 登录注册。

### 需求

| 编号 | 需求 | 优先级 |
|---|---|---|
| AUTH-001 | 支持邮箱注册和登录 | P0 |
| AUTH-002 | 支持 Google 登录 | P0 |
| AUTH-003 | 支持找回密码 | P0 |
| AUTH-004 | 支持用户资料页 | P1 |
| AUTH-005 | 支持账号删除 | P1 |

### 用户字段

```text
id
email
name
avatar_url
role: user/admin
created_at
updated_at
```

---

## 8.2 Chat 生图

### 功能说明

用户通过自然语言对话生成图片，并可以基于上下文继续修改。

### 核心能力

1. 文本生图。
2. 多轮上下文。
3. 图片作为上下文。
4. 生成多张候选图。
5. 支持尺寸选择。
6. 支持风格预设。
7. 支持重新生成。
8. 支持继续编辑。

### 输入项

```text
prompt
aspect_ratio
size
style_preset
number_of_images
reference_images
conversation_id
```

### 输出项

```text
generated_images
job_status
cost
message
```

### 状态

```text
pending
running
succeeded
failed
cancelled
```

### 验收标准

- 用户提交 Prompt 后，任务进入 pending。
- 前端可以看到任务进度。
- 生成成功后，图片自动展示在 Chat 中。
- 失败时显示错误，并退还积分。
- 用户刷新页面后，任务状态仍可恢复。

---

## 8.3 图片生成任务系统

### 功能说明

所有生图和编辑请求必须走异步任务系统。

### 需求

| 编号 | 需求 | 优先级 |
|---|---|---|
| JOB-001 | 创建生成任务 | P0 |
| JOB-002 | 支持任务重试 | P0 |
| JOB-003 | 支持任务失败回滚积分 | P0 |
| JOB-004 | 支持任务日志 | P1 |
| JOB-005 | 支持管理员查看任务 | P1 |
| JOB-006 | 支持用户取消任务 | P2 |

### 关键规则

1. 提交任务前检查积分。
2. 任务创建时预扣积分。
3. 成功后确认消费。
4. 失败后自动退款。
5. 所有任务必须记录模型、参数、输入图片和输出图片。

---

## 8.4 图片库

### 功能说明

用户可以管理自己生成、上传和编辑过的图片。

### 功能

1. 查看图片列表。
2. 查看图片详情。
3. 下载图片。
4. 删除图片。
5. 收藏图片。
6. 查看生成 Prompt。
7. 查看版本历史。
8. 发布到 Showcase。

### 图片类型

```text
generated
uploaded
edited
variation
```

### 图片可见性

```text
private
public
unlisted
```

---

## 8.5 Annotation 编辑器

### 功能说明

用户可以在图片上进行标注，并通过文字描述让 AI 修改指定区域。

### MVP 工具

| 工具 | 描述 | 优先级 |
|---|---|---|
| 画笔 Mask | 用户手动画出编辑区域 | P0 |
| 橡皮擦 | 擦除 mask | P0 |
| 矩形选区 | 框选区域 | P0 |
| 多边形选区 | 更精准选区 | P1 |
| 缩放/拖拽 | Canvas 操作 | P0 |
| Undo/Redo | 撤销重做 | P1 |
| Mask 透明度调节 | 预览编辑区域 | P1 |
| 原图/结果对比 | 对比修改前后 | P1 |

### 编辑输入

```text
source_image_id
mask_image
annotation_json
edit_prompt
strength
preserve_background
```

### Annotation JSON 示例

```json
{
  "version": "1.0",
  "imageId": "img_123",
  "canvas": {
    "width": 1024,
    "height": 1024
  },
  "annotations": [
    {
      "id": "ann_001",
      "type": "brush",
      "label": "replace object",
      "points": [[120, 200], [122, 203], [125, 207]],
      "color": "#ff0000"
    },
    {
      "id": "ann_002",
      "type": "rect",
      "label": "change background",
      "x": 300,
      "y": 220,
      "width": 400,
      "height": 300
    }
  ]
}
```

### 验收标准

- 用户可以在图片上画出编辑区域。
- 系统可以导出 mask PNG。
- 用户输入编辑指令后，可以生成新图。
- 新图保留原图版本关系。
- 用户可以返回继续编辑。

---

## 8.6 微调/精修功能

这里的“微调”在 MVP 中定义为**图片级编辑**，不做模型训练。

### MVP 支持

1. 局部替换。
2. 局部删除。
3. 改颜色。
4. 改背景。
5. 改风格。
6. 增强细节。
7. 保持主体不变。

### 示例指令

```text
把圈选区域里的沙发换成白色皮质沙发。
移除背景中的路人。
保持人物不变，把背景换成赛博朋克城市。
把这块区域变得更明亮。
```

### 暂不支持

1. 用户上传数据集训练模型。
2. LoRA 训练。
3. 长期角色专属模型。
4. 视频编辑。

---

## 8.7 Showcase

### 功能说明

用户可以发布公开作品，其他用户可以浏览、点赞、收藏。

### Showcase 列表

展示内容：

```text
图片
标题
作者
标签
点赞数
浏览数
生成模型
是否公开 Prompt
```

### Showcase 详情

展示内容：

```text
大图
标题
描述
作者信息
标签
Prompt
模型参数
相关推荐
点赞/收藏/分享
```

### 发布规则

1. 默认需要审核。
2. 用户可以选择是否公开 Prompt。
3. NSFW 或违规内容不能公开。
4. 管理员可下架作品。

### SEO 要求

1. Showcase 页面可被搜索引擎收录。
2. 每个公开作品有独立 slug。
3. 支持 OG image。
4. 自动生成 sitemap。
5. 支持结构化数据。

---

## 8.8 积分系统

### 功能说明

用户通过积分消费图片生成和编辑能力。

### 积分规则

| 操作 | 消耗 |
|---|---|
| 文本生图 1 张 | 1 credit |
| 高清生图 1 张 | 2 credits |
| 图片编辑 1 次 | 2 credits |
| 多图生成 | 按张数计算 |
| 失败任务 | 自动退回 |

实际 credit 成本可根据 GPT-Image-2 API 成本调整。

### 积分流水类型

```text
grant
consume
refund
purchase
subscription_grant
admin_adjustment
```

### 验收标准

- 所有积分变化必须有流水。
- 用户可以查看积分余额。
- 用户可以查看消费记录。
- 任务失败自动退款。
- 积分不足时不能创建任务。

---

## 8.9 支付与订阅

### 推荐套餐

| 套餐 | 价格 | 每月积分 | 适合用户 |
|---|---:|---:|---|
| Free | $0 | 20 credits | 试用用户 |
| Starter | $9/月 | 300 credits | 轻度用户 |
| Pro | $19/月 | 1000 credits | 创作者 |
| Studio | $49/月 | 3000 credits | 团队/电商 |
| Enterprise | Custom | Custom | 企业客户 |

### 功能

1. Stripe Checkout。
2. Stripe Customer Portal。
3. 订阅续费自动发放积分。
4. 支持一次性购买积分包。
5. 支持取消订阅。
6. 支持退款后的积分回滚。

---

## 8.10 内容安全

### 风险类型

1. 色情内容。
2. 暴力血腥。
3. 未成年人相关敏感内容。
4. 名人/公众人物冒用。
5. 政治敏感内容。
6. 版权侵权。
7. 仇恨和歧视内容。
8. 非法用途。

### 审核节点

```text
Prompt 提交前审核
上传图片审核
生成结果审核
Showcase 发布审核
用户举报审核
```

### 风控措施

1. Rate limit。
2. IP 限制。
3. 邮箱验证。
4. Cloudflare Turnstile。
5. 敏感词规则。
6. OpenAI Moderation 或第三方审核。
7. 管理员人工审核。

---

# 9. 非功能需求

## 9.1 性能

| 指标 | 要求 |
|---|---|
| 首页加载 | < 2s |
| App 首屏 | < 3s |
| Chat 消息提交响应 | < 500ms |
| 图片生成任务反馈 | < 1s 内显示 pending |
| 图片 CDN 加载 | 全球 CDN |
| Showcase 页面 LCP | < 2.5s |

## 9.2 可用性

1. 核心服务可用性目标：99.5%。
2. 生图任务失败必须可重试。
3. 第三方 AI API 异常时给出明确提示。
4. 用户刷新页面不会丢任务。
5. 图片存储必须有备份策略。

## 9.3 安全

1. 所有用户数据按 user_id 隔离。
2. 私有图片不允许被公开访问。
3. R2/S3 使用 signed URL 或受控代理。
4. Webhook 必须验签。
5. 管理后台仅 admin 可访问。
6. 防止 Prompt 注入影响系统配置。
7. 防止任意文件上传和 XSS。

---

# 10. 技术方案建议

## 10.1 推荐技术栈

```text
前端/后端：Next.js + TypeScript
UI：Tailwind CSS + shadcn/ui
数据库：Postgres，推荐 Neon 或 Supabase
ORM：Drizzle ORM
认证：Clerk
对象存储：Cloudflare R2
队列/任务：Inngest 或 Trigger.dev
图片编辑器：React Konva
支付：Stripe
邮件：Resend
监控：Sentry
分析：PostHog
部署：Vercel + Railway/Fly.io Worker
```

## 10.2 系统架构

```text
Browser
  ↓
Next.js App
  ↓
API Routes / Server Actions
  ↓
Postgres
  ↓
Job Queue
  ↓
Worker
  ↓
GPT-Image-2 / Image Provider
  ↓
Cloudflare R2
  ↓
Postgres 更新任务状态
  ↓
前端轮询 / SSE 获取结果
```

---

# 11. 数据库设计草案

## 11.1 users

```text
id
auth_provider_id
email
name
avatar_url
role
created_at
updated_at
```

## 11.2 conversations

```text
id
user_id
title
created_at
updated_at
```

## 11.3 messages

```text
id
conversation_id
user_id
role: user/assistant/system
content
image_ids
created_at
```

## 11.4 generation_jobs

```text
id
user_id
conversation_id
message_id
type: generate/edit/variation
status: pending/running/succeeded/failed/cancelled
model
prompt
input_image_ids
mask_image_id
output_image_ids
credit_cost
error_message
metadata
created_at
started_at
completed_at
```

## 11.5 images

```text
id
user_id
source_job_id
parent_image_id
type: generated/uploaded/edited
storage_key
url
width
height
mime_type
prompt
model
visibility: private/public/unlisted
metadata
created_at
updated_at
deleted_at
```

## 11.6 annotations

```text
id
user_id
image_id
job_id
annotation_json
mask_storage_key
created_at
updated_at
```

## 11.7 credit_transactions

```text
id
user_id
job_id
type: grant/consume/refund/purchase/subscription_grant/admin_adjustment
amount
balance_after
reason
stripe_event_id
created_at
```

## 11.8 subscriptions

```text
id
user_id
stripe_customer_id
stripe_subscription_id
plan
status
current_period_start
current_period_end
created_at
updated_at
```

## 11.9 showcase_items

```text
id
user_id
image_id
slug
title
description
tags
prompt_public
status: pending/approved/rejected/removed
likes_count
views_count
created_at
updated_at
published_at
```

## 11.10 moderation_results

```text
id
user_id
target_type: prompt/image/showcase
target_id
status: passed/flagged/blocked
categories
raw_result
created_at
```

---

# 12. API 草案

## 12.1 Chat

```http
POST /api/conversations
GET /api/conversations
GET /api/conversations/:id

POST /api/conversations/:id/messages
GET /api/conversations/:id/messages
```

## 12.2 生图任务

```http
POST /api/jobs/generate
POST /api/jobs/edit
GET /api/jobs/:id
GET /api/jobs/:id/events
POST /api/jobs/:id/cancel
```

## 12.3 图片

```http
GET /api/images
GET /api/images/:id
DELETE /api/images/:id
POST /api/images/:id/download
POST /api/images/:id/publish
```

## 12.4 Annotation

```http
POST /api/annotations
GET /api/images/:id/annotations
POST /api/annotations/:id/export-mask
```

## 12.5 Showcase

```http
GET /api/showcase
GET /api/showcase/:slug
POST /api/showcase
POST /api/showcase/:id/like
POST /api/showcase/:id/report
```

## 12.6 Billing

```http
GET /api/credits/balance
GET /api/credits/transactions
POST /api/billing/checkout
POST /api/billing/portal
POST /api/webhooks/stripe
```

---

# 13. 管理后台需求

## 13.1 用户管理

1. 查看用户列表。
2. 查看用户详情。
3. 查看用户任务和积分流水。
4. 禁用用户。
5. 手动调整积分。

## 13.2 任务管理

1. 查看所有任务。
2. 按状态筛选。
3. 查看失败原因。
4. 手动重试任务。
5. 查看 API 成本估算。

## 13.3 Showcase 审核

1. 查看待审核作品。
2. 通过作品。
3. 拒绝作品。
4. 下架作品。
5. 查看举报。

## 13.4 内容审核

1. 查看被拦截 Prompt。
2. 查看被标记图片。
3. 管理敏感词。
4. 处理用户举报。

---

# 14. 埋点与数据指标

## 14.1 核心指标

| 指标 | 说明 |
|---|---|
| 注册转化率 | 访问到注册 |
| 首次生图率 | 注册后完成第一次生成 |
| 生图成功率 | 成功任务 / 总任务 |
| 平均生成耗时 | 从创建任务到完成 |
| 编辑使用率 | 使用 Annotation 编辑的用户占比 |
| Showcase 发布率 | 发布作品用户占比 |
| 付费转化率 | 免费到付费 |
| 每用户 API 成本 | 控制毛利 |
| D1/D7/D30 留存 | 用户留存 |

## 14.2 推荐事件

```text
user_signed_up
conversation_created
prompt_submitted
generation_job_created
generation_job_succeeded
generation_job_failed
image_downloaded
image_edited
annotation_created
showcase_submitted
showcase_published
checkout_started
subscription_created
credits_purchased
```

---

# 15. MVP 版本范围

## 15.1 MVP 包含

1. 首页。
2. 登录注册。
3. Chat 生图。
4. 图片生成任务。
5. 图片历史。
6. 单张图片详情。
7. 基础 Annotation 编辑器。
8. 基础图片编辑任务。
9. Showcase 列表和详情。
10. 积分系统。
11. Stripe Checkout。
12. 管理后台审核。
13. 基础内容安全。
14. Sentry 和 PostHog。

## 15.2 MVP 不包含

1. 团队协作。
2. 自定义模型训练。
3. API 开放平台。
4. 高级批量生成。
5. 移动端 App。
6. 实时多人协作。
7. 复杂设计图层系统。
8. 视频生成和视频编辑。

---

# 16. 里程碑计划

## Phase 1：基础 SaaS 框架，1-2 周

交付：

1. Next.js 项目搭建。
2. Auth 接入。
3. Postgres Schema。
4. 用户系统。
5. R2 存储。
6. 基础 UI Layout。

## Phase 2：Chat 生图，2-3 周

交付：

1. Chat 页面。
2. Conversation 和 Message。
3. 生成任务系统。
4. Worker 调用 GPT-Image-2。
5. 图片保存。
6. 任务状态展示。

## Phase 3：图片库和编辑器，2-3 周

交付：

1. 图片列表。
2. 图片详情。
3. React Konva 编辑器。
4. Mask 导出。
5. 图片编辑任务。
6. 版本历史。

## Phase 4：商业化和 Showcase，2 周

交付：

1. 积分系统。
2. Stripe 支付。
3. Showcase 发布。
4. Showcase 审核。
5. SEO 页面。
6. 基础管理后台。

## Phase 5：Beta 发布，1 周

交付：

1. 内容审核。
2. Rate limit。
3. Bug 修复。
4. 埋点。
5. 文档和 FAQ。
6. 邀请制上线。

---

# 17. 关键交互细节

## 17.1 Chat 页面

左侧：

```text
会话列表
新建会话按钮
历史记录
```

中间：

```text
消息流
生成中的任务卡片
图片结果网格
```

底部：

```text
Prompt 输入框
上传参考图
尺寸选择
风格选择
生成数量
提交按钮
```

右侧，可选：

```text
当前图片详情
Prompt 参数
版本历史
快捷操作
```

## 17.2 图片结果卡片

每张图片提供：

```text
查看
编辑
下载
收藏
重新生成
发布 Showcase
复制 Prompt
删除
```

## 17.3 编辑器页面

左侧工具栏：

```text
画笔
橡皮擦
矩形
多边形
移动
缩放
Undo
Redo
```

中间：

```text
Canvas 图片编辑区域
Mask 半透明覆盖层
```

右侧：

```text
编辑指令输入框
保留主体开关
强度调节
生成按钮
版本历史
```

---

# 18. 权限规则

## 18.1 图片访问

| 图片状态 | 访问权限 |
|---|---|
| private | 仅本人 |
| unlisted | 拥有链接的人 |
| public | 所有人 |
| deleted | 不可访问 |

## 18.2 角色权限

| 角色 | 权限 |
|---|---|
| guest | 浏览首页、价格页、公开 Showcase |
| user | 生图、编辑、管理图片、发布 Showcase |
| admin | 用户管理、任务管理、审核、积分调整 |

---

# 19. 风险与应对

## 19.1 AI API 成本不可控

应对：

1. 积分预扣。
2. 不同尺寸不同价格。
3. 限制免费用户生成次数。
4. 监控单用户成本。
5. 异常用户限流。

## 19.2 生图结果不稳定

应对：

1. 提供重新生成。
2. 保存 Prompt 和参数。
3. 支持多张候选。
4. 对失败任务自动重试。

## 19.3 内容违规

应对：

1. Prompt 审核。
2. 上传图片审核。
3. Showcase 审核。
4. 用户举报。
5. 高风险账号限制。

## 19.4 图片编辑效果不符合预期

应对：

1. 提供 mask 预览。
2. 提供编辑强度参数。
3. 支持版本回退。
4. 提供示例 Prompt。
5. 提供“只修改圈选区域”默认策略。

## 19.5 域名/品牌风险

应对：

1. 尽快购买 `patchmuse.com`。
2. 同时注册社交账号。
3. 查询商标风险。
4. 注册备用域名，例如：
   ```text
   patchmuse.ai
   patchmuse.app
   getpatchmuse.com
   usepatchmuse.com
   ```
5. 如果计划长期运营，尽早做商标申请。

---

# 20. 品牌初稿

## 20.1 品牌名

```text
PatchMuse
```

## 20.2 品牌解释

- **Patch**：局部修补、精准修改、区域编辑。
- **Muse**：灵感、创意、艺术缪斯。

合起来表达：

> 一个帮助用户生成、标注和精修图片的 AI 创作伙伴。

## 20.3 Slogan 候选

英文：

```text
Generate, mark, and refine images with AI.
```

```text
Create images by chat. Refine them by marking.
```

```text
Your AI canvas for precise image creation.
```

中文：

```text
一句话生成图片，圈一下精准修改。
```

```text
从灵感到精修，一站式 AI 图片创作。
```

```text
用对话生成，用标注修改。
```

## 20.4 首页主文案

### Hero 标题

```text
Create and refine images through conversation.
```

### Hero 副标题

```text
PatchMuse lets you generate images with AI, mark the areas you want to change, and refine every detail through simple prompts.
```

### 中文版

```text
用对话生成图片，用标注精准修改。
```

```text
PatchMuse 帮你从一句 Prompt 开始创作图片，并通过圈选、画笔和自然语言完成局部精修。
```

---

# 21. 成功标准

MVP 上线后 30 天目标：

| 指标 | 目标 |
|---|---:|
| 注册用户 | 500+ |
| 完成首次生图用户比例 | > 50% |
| 生图成功率 | > 90% |
| Annotation 编辑使用率 | > 20% |
| 付费转化率 | 3%-5% |
| Showcase 发布作品 | 100+ |
| D7 留存 | > 15% |
| 平均任务失败率 | < 10% |

---

# 22. 最终建议

我建议正式确定品牌为：

```text
PatchMuse
```

主域名：

```text
patchmuse.com
```

产品定位：

```text
AI image creation and editing through chat and annotation.
```

中文定位：

```text
通过对话和标注完成 AI 图片生成与精修。
```

MVP 的核心不要做得太散，优先把这三个体验打磨好：

1. **Chat 生图流畅。**
2. **圈选区域后能稳定局部修改。**
3. **图片历史、版本和 Showcase 能沉淀内容。**

只要这三点做好，PatchMuse 就不只是一个普通生图网站，而是一个真正有工作流价值的 AI 图片创作工具。
