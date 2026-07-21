# Cinema +

> 基于 MERN 栈的在线电影票预订 Web 应用

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## 项目简介

Cinema + 是一个完整的在线电影票预订系统，采用 MongoDB、Express.js、React/Redux 和 Node.js 构建。系统分为用户端和管理端两部分，提供电影浏览、影院查询、座位选择、预订管理等核心功能。

**项目地址**: [cinema-plus-web](https://github.com/rick-peng-li/cinema-plus-web)

## 更新日志

### 2026-07-21

#### 后台管理功能完善

- **列表操作功能**：为电影、影院、场次、预订、用户列表添加了查看详情、编辑和删除功能
- **查看详情**：独立的只读弹窗，显示完整信息，不可编辑
- **删除确认**：所有删除操作都需要确认，防止误触
- **用户权限控制**：
  - 超级管理员不能被删除
  - 当前登录用户不能操作自己
  - 高权限用户才能删除低权限用户
  - 同级用户不能相互删除
- **列表排序**：所有列表按创建时间倒序排列，最新数据显示在最前面

#### 接口优化

- **放映场次接口**：使用 MongoDB `populate` 关联查询，返回电影名称和影院名称
- **所有列表接口**：添加了 `sort({ _id: -1 })` 排序

#### Bug 修复

- **DatePicker 错误**：修复了 `value.isValid is not a function` 错误
- **TablePagination API**：修复了 MUI X v7 API 变更导致的 `onPageChange` 缺失错误
- **新增后不刷新**：修复了新增/编辑成功后不关闭弹窗和不刷新列表的问题
- **删除后不刷新**：修复了删除操作后列表不更新的问题

## 技术架构

### 前端技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 18.3.1 | 用户界面框架 |
| Vite | 5.4.21 | 构建工具 |
| Redux | 5.0.1 | 状态管理 |
| React Router | 6.23.1 | 路由管理 |
| Material-UI | 5.18.0 | UI 组件库 |
| Chart.js | 4.4.3 | 数据可视化 |
| FullCalendar | 6.1.11 | 日历组件 |
| React Slick | 0.30.2 | 轮播组件 |

### 后端技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Node.js | 18.x+ | 运行时环境 |
| Express.js | 4.19.2 | Web 应用框架 |
| MongoDB | 6.x+ | NoSQL 数据库 |
| Mongoose | 8.4.0 | MongoDB ODM |
| JSON Web Token | 9.0.2 | 身份认证 |
| Bcrypt.js | 2.4.3 | 密码加密 |
| Nodemailer | 6.9.13 | 邮件发送 |
| QRCode | 1.5.3 | 二维码生成 |

## 功能模块

### 用户端功能

- **首页** - 展示热门电影、最新电影轮播
- **电影详情** - 查看电影详细信息、海报、演员表
- **影院列表** - 浏览所有影院信息
- **电影分类** - 按类型筛选电影
- **座位预订** - 选择座位、填写订单信息
- **邀请功能** - 发送观影邀请邮件
- **我的预订** - 查看个人预订记录
- **签到功能** - 通过二维码扫码签到
- **注册登录** - 支持邮箱、Facebook、Google 登录

### 管理端功能

- **仪表盘** - 数据统计总览（电影数、影院数、用户数、预订数、利润等）
- **电影管理** - 添加、编辑、删除电影，上传海报
- **影院管理** - 添加、编辑、删除影院
- **放映时间管理** - 管理电影放映场次
- **预订管理** - 查看和管理所有预订记录
- **用户管理** - 管理系统用户，分配角色
- **账户管理** - 修改个人信息和头像

## 页面结构

### 公共页面 (`client/src/pages/Public`)

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | 电影轮播、热门电影展示 |
| 电影详情 | `/movie/:id` | 电影信息和购票入口 |
| 影院列表 | `/cinemas` | 所有影院展示 |
| 电影分类 | `/movie/category/:category` | 按类型筛选电影 |
| 预订页面 | `/movie/booking/:id` | 座位选择和订单提交 |
| 签到页面 | `/checkin/:reservationId` | 扫码签到 |
| 我的预订 | `/mydashboard` | 个人预订记录 |
| 登录 | `/login` | 用户登录 |
| 注册 | `/register` | 用户注册 |

### 管理页面 (`client/src/pages/Admin`)

| 页面 | 路径 | 说明 |
|------|------|------|
| 仪表盘 | `/admin/dashboard` | 数据统计面板 |
| 电影管理 | `/admin/movies` | 电影 CRUD 操作 |
| 影院管理 | `/admin/cinemas` | 影院 CRUD 操作 |
| 放映时间 | `/admin/showtimes` | 场次管理 |
| 预订管理 | `/admin/reservations` | 预订记录管理 |
| 用户管理 | `/admin/users` | 用户管理 |
| 账户管理 | `/admin/account` | 个人设置 |

## API 接口

### 用户接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/users` | 注册用户 | 公开 |
| POST | `/users/login` | 用户登录 | 公开 |
| POST | `/users/login/facebook` | Facebook 登录 | 公开 |
| POST | `/users/login/google` | Google 登录 | 公开 |
| POST | `/users/logout` | 登出当前设备 | 用户 |
| POST | `/users/logoutAll` | 登出所有设备 | 用户 |
| GET | `/users` | 获取所有用户 | 超级管理员 |
| GET | `/users/me` | 获取当前用户 | 用户 |
| GET | `/users/:id` | 获取指定用户 | 超级管理员 |
| PATCH | `/users/me` | 更新当前用户 | 用户 |
| PATCH | `/users/:id` | 更新指定用户 | 超级管理员 |
| DELETE | `/users/:id` | 删除用户 | 超级管理员 |
| POST | `/users/photo/:id` | 上传用户头像 | 用户 |

### 电影接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/movies` | 创建电影 | 管理员 |
| GET | `/movies` | 获取所有电影 | 公开 |
| GET | `/movies/:id` | 获取电影详情 | 公开 |
| PUT | `/movies/:id` | 更新电影 | 管理员 |
| DELETE | `/movies/:id` | 删除电影 | 管理员 |
| POST | `/movies/photo/:id` | 上传电影海报 | 管理员 |
| GET | `/movies/usermodeling/:username` | 获取推荐电影 | 公开 |

### 影院接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/cinemas` | 创建影院 | 管理员 |
| GET | `/cinemas` | 获取所有影院 | 公开 |
| GET | `/cinemas/:id` | 获取影院详情 | 公开 |
| PATCH | `/cinemas/:id` | 更新影院 | 管理员 |
| DELETE | `/cinemas/:id` | 删除影院 | 管理员 |
| POST | `/cinemas/photo/:id` | 上传影院图片 | 管理员 |
| GET | `/cinemas/usermodeling/:username` | 获取推荐影院 | 公开 |

### 放映时间接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/showtimes` | 创建放映场次 | 管理员 |
| GET | `/showtimes` | 获取所有场次 | 用户 |
| GET | `/showtimes/:id` | 获取场次详情 | 用户 |
| PATCH | `/showtimes/:id` | 更新场次 | 管理员 |
| DELETE | `/showtimes/:id` | 删除场次 | 管理员 |

### 预订接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/reservations` | 创建预订 | 用户 |
| GET | `/reservations` | 获取所有预订 | 用户 |
| GET | `/reservations/:id` | 获取预订详情 | 公开 |
| GET | `/reservations/checkin/:id` | 签到确认 | 公开 |
| PATCH | `/reservations/:id` | 更新预订 | 管理员 |
| DELETE | `/reservations/:id` | 删除预订 | 管理员 |
| GET | `/reservations/usermodeling/:username` | 获取推荐座位 | 用户 |

### 邀请接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/invitations` | 发送邀请邮件 | 用户 |

## 项目结构

```
cinema-plus-web/
├── client/                    # 前端应用
│   ├── src/
│   │   ├── components/        # 组件
│   │   │   └── layouts/       # 布局组件
│   │   ├── pages/             # 页面组件
│   │   │   ├── Admin/         # 管理端页面
│   │   │   └── Public/        # 用户端页面
│   │   ├── router/            # 路由配置
│   │   ├── store/             # Redux 状态管理
│   │   │   ├── actions/       # 动作
│   │   │   ├── reducers/      # 处理器
│   │   │   └── types/         # 类型定义
│   │   ├── App.jsx            # 应用入口组件
│   │   ├── main.jsx           # 应用入口文件
│   │   └── index.css          # 全局样式
│   ├── index.html             # HTML 模板
│   ├── vite.config.js         # Vite 配置
│   ├── jsconfig.json          # JS 配置
│   └── package.json
├── server/                    # 后端应用
│   ├── src/
│   │   ├── routes/            # API 路由
│   │   ├── models/            # 数据模型
│   │   ├── middlewares/       # 中间件
│   │   ├── utils/             # 工具函数
│   │   ├── db/                # 数据库连接
│   │   └── index.js           # 服务入口
│   ├── .env                   # 环境变量
│   └── package.json
├── Dockerfile                 # Docker 配置
├── LICENSE                    # 许可证
└── README.md                  # 项目说明
```

## 启动方式

### 环境要求

- Node.js 18.x 或更高版本
- MongoDB 6.x 或更高版本
- Docker（可选）

### 安装依赖

```bash
# 安装服务端依赖
cd server
npm install

# 安装客户端依赖
cd ../client
npm install
```

### 配置环境变量

在 `server` 目录下创建 `.env` 文件：

```
PORT=8080
MONGODB_URI=mongodb://localhost:27017/cinema-plus
JWT_SECRET=your_jwt_secret_key_here
```

### 启动服务

```bash
# 启动服务端（终端1）
cd server
npm run dev

# 启动客户端（终端2）
cd client
npm run dev
```

### 使用 Docker 启动

```bash
# 启动 MongoDB
docker run -d -p 27017:27017 mongo

# 启动服务端
cd server
npm run dev

# 启动客户端
cd client
npm run dev
```

### 访问地址

- 前端：http://localhost:5173
- 后端 API：http://localhost:8080

## 许可证

MIT License