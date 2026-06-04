
# PocketBase Setup Guide

## 1. 配置 PocketBase 地址

编辑 `.env.local` 文件，将 `http://localhost:8090` 替换为你的实际 PocketBase 地址：

```
NEXT_PUBLIC_POCKETBASE_URL=http://your-pocketbase-ip:8090
```

## 2. 初始化 PocketBase

1. 访问你的 PocketBase 管理后台（http://your-pocketbase-ip:8090/_/）
2. 创建管理员账户
3. 登录管理后台

## 3. 创建 Todo 集合

1. 在管理后台中，点击 "Collections"
2. 点击 "New collection"
3. 选择 "Base collection"
4. 集合名称填写：`todos`
5. 添加以下字段：

- `title` (类型: Text, 必填: Yes)
- `completed` (类型: Bool, 默认值: false)

6. 点击 "Create"

## 4. 配置集合权限

在 `todos` 集合的设置中，配置 API 规则（Rules）：

- **List/Search**: `@request.auth.id != ""`
- **View**: `@request.auth.id != ""`
- **Create**: `@request.auth.id != ""`
- **Update**: `@request.auth.id != ""`
- **Delete**: `@request.auth.id != ""`

这样只有登录用户才能访问和操作 todo 数据。

## 5. 配置用户集合（可选）

确保 `users` 集合允许注册和登录（默认配置通常已经支持）。

## 6. 启动 Next.js 应用

```bash
npm run dev
```

然后访问 http://localhost:3000

## 功能说明

- **用户认证**: 支持用户注册、登录和登出
- **Todo 管理**: 支持创建、查看、编辑、删除和完成标记 todo 项
- **数据持久化**: 所有数据存储在 PocketBase 中

## PocketBase 常用 API 示例

### 获取记录列表
```javascript
const records = await pb.collection('todos').getList(1, 50, {
  sort: '-created',
  filter: 'completed = false',
});
```

### 创建记录
```javascript
const record = await pb.collection('todos').create({
  title: 'New todo',
  completed: false,
});
```

### 更新记录
```javascript
const record = await pb.collection('todos').update('RECORD_ID', {
  title: 'Updated title',
});
```

### 删除记录
```javascript
await pb.collection('todos').delete('RECORD_ID');
```
