
# PocketBase + Next.js 演示项目

这是一个完整的 Next.js 项目，演示了如何使用 PocketBase 进行用户认证和数据管理。

## 功能特性

- ✅ 用户注册和登录
- ✅ 用户认证状态管理
- ✅ 数据的增删改查（CRUD）
- ✅ 响应式 UI 设计（使用 Tailwind CSS）
- ✅ TypeScript 支持

## 快速开始

### 1. 配置 PocketBase 地址

编辑 `.env.local` 文件，将 PocketBase 的地址替换为你实际的地址：

```bash
NEXT_PUBLIC_POCKETBASE_URL=http://your-pocketbase-ip:8090
```

### 2. 设置 PocketBase

#### 2.1 访问管理后台

打开浏览器，访问你的 PocketBase 管理后台：
```
http://your-pocketbase-ip:8090/_/
```

首次访问时，创建一个管理员账户。

#### 2.2 配置用户集合权限（重要！）

在开始注册用户之前，需要确保 PocketBase 的用户集合允许创建用户：

1. 在管理后台，点击 "Collections"
2. 找到 `users` 集合（这是 PocketBase 自带的）
3. 点击右侧的齿轮图标进入设置
4. 选择 "API Rules" 标签
5. 确保有以下规则配置（如果没有，点击 "Add rule" 添加）：

   | 操作 | 规则 |
   |------|------|
   | Create | `@request.auth.id = ""`（允许匿名用户注册） |
   | List/Search | `@request.auth.id != ""` |
   | View | `@request.auth.id != ""` |
   | Update | `@request.auth.id = id`（用户只能更新自己） |
   | Delete | `@request.auth.id = id` |

#### 2.3 创建 Todo 集合

1. 在管理后台，点击 "Collections" → "New collection"
2. 选择 "Base collection"
3. 集合名称输入：`todos`
4. 添加以下字段：

   | 字段名 | 类型 | 必填 | 默认值 |
   |--------|------|------|--------|
   | title  | Text | ✅ | - |
   | completed | Bool | ❌ | false |

5. 点击 "Create"

#### 2.4 配置 Todo 集合权限

在 `todos` 集合的设置中，找到 "API Rules" 部分，配置如下：

- **List/Search**: `@request.auth.id != ""`
- **View**: `@request.auth.id != ""`
- **Create**: `@request.auth.id != ""`
- **Update**: `@request.auth.id != ""`
- **Delete**: `@request.auth.id != ""`

这样只有登录用户才能访问和操作数据。

### 3. 运行项目

```bash
# 开发模式
npm run dev

# 生产构建
npm run build

# 生产模式运行
npm start
```

开发服务器将在 http://localhost:3000 启动。

## 项目结构

```
src/
├── app/
│   ├── layout.tsx        # 根布局（包含 AuthProvider）
│   └── page.tsx          # 主页面
├── components/
│   ├── AuthForm.tsx      # 登录/注册表单
│   └── TodoList.tsx      # Todo 列表组件
└── lib/
    ├── auth.tsx          # 认证上下文和 hooks
    └── pocketbase.ts     # PocketBase 客户端配置
```

## PocketBase 常用操作示例

### 初始化客户端

```typescript
import PocketBase from 'pocketbase';

const pb = new PocketBase('http://localhost:8090');
```

### 用户认证

```typescript
// 登录
await pb.collection('users').authWithPassword(email, password);

// 注册
await pb.collection('users').create({
  email,
  password,
  passwordConfirm,
});

// 登出
pb.authStore.clear();

// 获取当前用户
const user = pb.authStore.model;
```

### 数据操作

```typescript
// 获取列表
const records = await pb.collection('todos').getList(1, 50, {
  sort: '-created',
  filter: 'completed = false',
});

// 获取单条记录
const record = await pb.collection('todos').getOne('RECORD_ID');

// 创建记录
const record = await pb.collection('todos').create({
  title: 'New todo',
  completed: false,
});

// 更新记录
const record = await pb.collection('todos').update('RECORD_ID', {
  title: 'Updated title',
  completed: true,
});

// 删除记录
await pb.collection('todos').delete('RECORD_ID');
```

## 技术栈

- [Next.js 16](https://nextjs.org/) - React 框架
- [PocketBase](https://pocketbase.io/) - 开源后端
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全

## 下一步

- 查看 [PocketBase 文档](https://pocketbase.io/docs/)
- 探索更多 PocketBase 功能，如文件上传、实时订阅等
- 扩展项目，添加更多功能如用户个人资料、标签等
