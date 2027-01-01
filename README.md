# discourse-trustlevel-display

[![Discourse Plugin](https://github.com/AkarinLiu/discourse-trustlevel-display/actions/workflows/discourse-plugin.yml/badge.svg)](https://github.com/AkarinLiu/discourse-trustlevel-display/actions/workflows/discourse-plugin.yml)

A Discourse plugin that shows users their trust level upgrade progress and warns TL3 users when their Leader status is at risk.

**English** | [简体中文](#简体中文)

---

## English

### Features

- **Progress on the user card and profile summary** — rendered through the `user-card-before-badges` and `user-summary-stat` outlets.
- **Dedicated progress page** — available at `/u/<username>/trustlevel`, linked from the community sidebar and the user profile navigation (including the user nav sidebar).
- **Requirement breakdown** — shows current value, required value, and percentage for each TL1, TL2, and TL4 requirement.
- **TL4 upgrade conditions** — TL3 users see reference conditions for TL4 promotion (based on Discourse's TL3 requirements) along with a note that TL4 is granted manually by staff.
- **TL4 application entry** — TL3 users can apply for TL4 from their own progress page; the button opens a new private message to the configured group (default `admins`) with a pre-filled title and body.
- **TL3 downgrade risk** — checks Discourse's own TL3 requirements and flags any metric that falls below 90% of its threshold. Risk badges are shown only after a user reaches TL3; users below TL3 see unmet requirements marked as not achieved in gray.
- **Visibility control** — progress can be visible only to the user and staff, or to everyone.
- **Localization** — English and Simplified Chinese included.

### Requirements

- Discourse `3.4.0.beta2` or newer for the current release. Older versions are pinned to plugin version `0.1.1` through `.discourse-compatibility`.
- Users must be logged in to view progress.

### Installation

Clone the plugin into your Discourse `plugins` directory and rebuild:

```bash
cd /var/discourse
git clone https://github.com/AkarinLiu/discourse-trustlevel-display.git plugins/discourse-trustlevel-display
./launcher rebuild app
```

For a development checkout, clone it into `plugins/` there and restart the server.

### Settings

| Setting                                | Default     | Description                                                                     |
| -------------------------------------- | ----------- | ------------------------------------------------------------------------------- |
| `trustlevel_display_enabled`                  | `true`      | Enable the progress display.                                                             |
| `trustlevel_display_visibility`               | `only_self` | `only_self`: visible to the user and staff. `everyone`: visible to all users.           |
| `trustlevel_display_tl4_application_enabled`  | `true`      | Show the TL4 application button on the user's own progress page.                         |
| `trustlevel_display_tl4_application_group`    | `admins`    | Group name that receives TL4 application private messages.                              |

### Usage

- The user card and profile summary show a compact level-to-level progress bar.
- `/u/<username>/trustlevel` shows the full progress page. For TL3 users it lists TL4 upgrade conditions and notes that TL4 is granted manually by staff. On their own page, TL3 users see an **Apply for TL4** button that opens a private message to the configured admin group.
- `GET /trustlevel/progress/<username>.json` returns the progress summary. The `requirements` array is included only when the viewer is the user themselves or staff.

Example response:

```json
{
  "trust_level": 1,
  "next_level": 2,
  "is_tl4": false,
  "overall_progress_percent": 42,
  "downgrade_risk": false,
  "requirements": [
    {
      "name": "days_visited",
      "current": 5,
      "required": 15,
      "percentage": 33,
      "met": false
    }
  ]
}
```

TL3 requirement entries also contain an `at_risk` flag.

### Development and tests

Clone the plugin into a Discourse development checkout's `plugins/` directory, then run:

```bash
# Backend specs
LOAD_PLUGINS=1 bin/turbo_rspec plugins/discourse-trustlevel-display/spec --exclude-pattern="*spec/system*"

# System specs
LOAD_PLUGINS=1 bin/turbo_rspec plugins/discourse-trustlevel-display/spec/system

# Frontend (QUnit) tests
bin/rake plugin:qunit['discourse-trustlevel-display','1200000']
```

Run the linters:

```bash
bundle install
bundle exec rubocop .

pnpm install
pnpm lint
```

### CI

`.github/workflows/discourse-plugin.yml` calls Discourse's reusable [plugin workflow](https://github.com/discourse/.github/blob/main/.github/workflows/discourse-plugin.yml) on pushes, pull requests, and manual runs. It automatically detects and runs backend, frontend, and system tests against the latest Discourse core, plus core boot and compatibility checks. The linting job runs RuboCop and the ESLint, Stylelint, and Prettier checks.

### License

MIT

---

## 简体中文

一个用于展示用户信任级别升级进度，并在 TL3 用户面临降级风险时给出提示的 Discourse 插件。

### 功能

- **用户卡片与个人简介摘要**：通过 `user-card-before-badges` 和 `user-summary-stat` 插槽展示紧凑的进度条。
- **独立进度页**：访问 `/u/<用户名>/trustlevel`，可从社区侧边栏和用户资料导航（包括用户资料侧边栏）进入。
- **升级要求明细**：展示 TL1、TL2、TL4 每项要求的当前值、目标值和完成百分比。
- **TL4 升级条件**：TL3 用户可以查看 TL4 晋升的参考条件（基于 Discourse 的 TL3 要求），并提示 TL4 由管理人员手动授予。
- **TL4 申请入口**：TL3 用户可在自己的进度页申请 TL4，点击按钮会自动打开给指定群组（默认 `admins`）的私信编辑器，并预填申请标题和正文。
- **TL3 降级风险**：检查 Discourse 自带的 TL3 要求，任何指标低于阈值的 90% 时标记为有风险。有风险标识仅在用户升级至 TL3 后显示；TL3 以下用户未达成的条件显示为灰色的未达成标识。
- **可见性控制**：进度可以仅对本人和staff可见，也可以对所有人可见。
- **多语言**：内置英文和简体中文。

### 环境要求

- 当前版本需要 Discourse `3.4.0.beta2` 或更高版本；更低版本会通过 `.discourse-compatibility` 固定使用插件 `0.1.1`。
- 用户需要登录后才能查看进度。

### 安装

将插件克隆到 Discourse 的 `plugins` 目录并重新构建：

```bash
cd /var/discourse
git clone https://github.com/AkarinLiu/discourse-trustlevel-display.git plugins/discourse-trustlevel-display
./launcher rebuild app
```

开发环境直接将仓库克隆到 Discourse 源码的 `plugins/` 目录，然后重启服务即可。

### 设置

| 设置项                          | 默认值      | 说明                                                       |
| ------------------------------- | ----------- | ---------------------------------------------------------- |
| `trustlevel_display_enabled`                 | `true`      | 是否启用进度展示。                                              |
| `trustlevel_display_visibility`              | `only_self` | `only_self`：仅本人和staff可见；`everyone`：所有用户可见。      |
| `trustlevel_display_tl4_application_enabled` | `true`      | 是否在用户本人的进度页显示 TL4 申请按钮。                       |
| `trustlevel_display_tl4_application_group`   | `admins`    | 接收 TL4 申请私信的群组名称。                                   |

### 使用

- 用户卡片和个人简介摘要中会显示当前级别到下一级别的进度条。
- `/u/<用户名>/trustlevel` 为完整进度页；TL3 用户会在此看到 TL4 升级条件，以及 TL4 由管理人员手动授予的提示。查看自己的进度页时还会显示“申请 TL4”按钮，点击后会打开发送给指定管理员群组的私信并预填申请内容。
- `GET /trustlevel/progress/<用户名>.json` 返回进度摘要；仅当查看者是本人或staff时才会包含 `requirements` 明细。

### 开发与测试

将插件放入 Discourse 开发环境的 `plugins/` 目录后执行：

```bash
# 后端测试
LOAD_PLUGINS=1 bin/turbo_rspec plugins/discourse-trustlevel-display/spec --exclude-pattern="*spec/system*"

# 系统测试
LOAD_PLUGINS=1 bin/turbo_rspec plugins/discourse-trustlevel-display/spec/system

# 前端（QUnit）测试
bin/rake plugin:qunit['discourse-trustlevel-display','1200000']
```

运行代码检查：

```bash
bundle install
bundle exec rubocop .

pnpm install
pnpm lint
```

### 持续集成

`.github/workflows/discourse-plugin.yml` 会在推送、Pull Request 和手动触发时调用 Discourse 官方可复用的[插件工作流](https://github.com/discourse/.github/blob/main/.github/workflows/discourse-plugin.yml)，自动检测并运行后端、前端和系统测试，同时执行核心启动与版本兼容性检查。lint 任务会运行 RuboCop 以及 ESLint、Stylelint、Prettier 检查。

### 许可证

MIT
