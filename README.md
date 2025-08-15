# 🎮 Game Server - Line 98 & Tic-Tac-Toe

Server game được xây dựng với NestJS, hỗ trợ hai game phổ biến: Line 98 và Tic-Tac-Toe với nhiều tính năng nâng cao.

## 🚀 Tính năng

### 🔐 Authentication & Security
- Đăng ký/đăng nhập với JWT tokens
- Mã hóa mật khẩu với bcrypt
- Bảo vệ API endpoints với Guards

### 🎯 Line 98 Game
- Bàn cờ 9x9 với 5 màu bi khác nhau
- Thuật toán tìm đường thông minh (BFS)
- Xóa line khi có 5+ bi cùng màu liên tiếp
- Hệ thống điểm số và high score
- Logic game hoàn chỉnh với validation

### ⭕ Tic-Tac-Toe Game  
- Bàn cờ 15x15 nâng cao
- Cần 5 ô liên tiếp để thắng
- Chế độ PvP và PvAI
- AI đơn giản với strategy center-first
- Thống kê win/loss/draw

### 📊 Features khác
- Bảng xếp hạng và thống kê
- Database SQLite với TypeORM
- API documentation với Swagger
- Validation với class-validator
- Static file serving

## 🛠️ Cài đặt

### Prerequisites
- Node.js (v18+ recommended)
- npm hoặc yarn

### Bước 1: Clone và cài đặt dependencies
```bash
cd game-server
npm install
```

### Bước 2: Build project
```bash
npm run build
```

### Bước 3: Chạy server
```bash
# Development mode
npm run start:dev

# Production mode  
npm start
```

Server sẽ chạy tại: http://localhost:3000

## 📚 API Documentation

Truy cập Swagger UI tại: http://localhost:3000/api

### Authentication Endpoints

#### Đăng ký tài khoản
```http
POST /users/register
Content-Type: application/json

{
  "username": "player123",
  "email": "player@example.com", 
  "password": "strongPassword123"
}
```

#### Đăng nhập
```http
POST /auth/login
Content-Type: application/json

{
  "usernameOrEmail": "player123",
  "password": "strongPassword123"
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "username": "player123",
    "email": "player@example.com",
    "line98HighScore": 0,
    "ticTacToeWins": 0,
    "ticTacToeLosses": 0,
    "ticTacToeDraws": 0
  }
}
```

### Line 98 Endpoints

#### Tạo game mới
```http
POST /games/line98/new
Authorization: Bearer {token}
```

#### Thực hiện nước đi
```http
POST /games/line98/move  
Authorization: Bearer {token}
Content-Type: application/json

{
  "fromRow": 2,
  "fromCol": 3,
  "toRow": 5,
  "toCol": 7,
  "gameState": {
    "board": [...],
    "score": 0,
    "nextBalls": [1, 3, 2],
    "isGameOver": false,
    "moves": 0
  }
}
```

### Tic-Tac-Toe Endpoints

#### Tạo game mới
```http
POST /games/tic-tac-toe/new
Authorization: Bearer {token}
Content-Type: application/json

{
  "player2Id": "uuid-optional" // Để trống để chơi với AI
}
```

#### Thực hiện nước đi
```http
POST /games/tic-tac-toe/move
Authorization: Bearer {token}
Content-Type: application/json

{
  "row": 7,
  "col": 7,
  "gameState": {
    "board": [...],
    "currentPlayer": "X",
    "player1Id": "uuid",
    "player2Id": "uuid-or-null",
    "isGameOver": false,
    "isDraw": false,
    "moves": 0
  }
}
```

## 🎯 Cách chơi

### Line 98
1. Di chuyển bi từ vị trí này sang vị trí khác
2. Tạo đường line 5+ bi cùng màu (ngang/dọc/chéo) để ghi điểm
3. Điểm = số_bi^2 * 10
4. Game over khi không còn ô trống

### Tic-Tac-Toe 15x15
1. Luân phiên đặt X và O
2. Mục tiêu: tạo 5 ký tự liên tiếp (ngang/dọc/chéo)
3. Chơi với bạn bè hoặc AI
4. AI sử dụng strategy ưu tiên center

## 🏗️ Kiến trúc

```
src/
├── auth/                 # Authentication module
│   ├── guards/          # JWT Auth Guards
│   ├── strategies/      # Passport strategies  
│   └── dto/            # Login DTOs
├── users/               # User management
│   ├── entities/       # User entity
│   └── dto/           # User DTOs
├── games/
│   ├── entities/       # GameSession entity
│   ├── line98/        # Line 98 game logic
│   └── tic-tac-toe/   # Tic-Tac-Toe game logic
└── app.module.ts       # Main app module
```

### Tech Stack
- **Framework**: NestJS 11.x
- **Database**: SQLite + TypeORM
- **Authentication**: JWT + Passport
- **Validation**: class-validator + class-transformer
- **Documentation**: Swagger/OpenAPI
- **Security**: bcrypt password hashing

## 🧪 Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests  
npm run test:e2e
```

## 🔧 Development

### Thêm game mới
1. Tạo service trong `src/games/new-game/`
2. Implement game logic và validation
3. Tạo controller với API endpoints
4. Tạo module và import vào AppModule
5. Cập nhật entities nếu cần

### Database Schema
```sql
-- Users table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  password TEXT,
  line98HighScore INTEGER DEFAULT 0,
  ticTacToeWins INTEGER DEFAULT 0,
  ticTacToeLosses INTEGER DEFAULT 0,
  ticTacToeDraws INTEGER DEFAULT 0,
  createdAt DATETIME,
  updatedAt DATETIME
);

-- Game sessions table  
CREATE TABLE game_sessions (
  id TEXT PRIMARY KEY,
  gameType TEXT,
  status TEXT DEFAULT 'waiting',
  player1_id TEXT,
  player2_id TEXT,
  winner_id TEXT,
  gameState JSON,
  score INTEGER,
  createdAt DATETIME,
  updatedAt DATETIME
);
```

## 🚀 Deployment

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/main"]
```

### Environment Variables
```env
JWT_SECRET=your-secret-key
PORT=3000
DATABASE_URL=sqlite:game_server.db
```

## 📈 Performance

### Line 98 Optimizations
- BFS path finding: O(V + E) complexity
- Efficient line detection algorithms
- Optimized board state management

### Tic-Tac-Toe Optimizations  
- Smart AI move calculation
- Win condition checking: O(1) for last move
- Minimal memory usage for 15x15 board

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

Developed as part of NestJS learning project - Game Server Implementation

---

### 🎮 Happy Gaming! 🎮
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
