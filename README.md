# Checklist App

이 프로젝트는 Vite + React 기반 프론트엔드와 Node.js + Express 기반 백엔드로 구성된 체크리스트 웹 애플리케이션입니다. 데이터는 서버 메모리 배열에 저장되며, REST API로 프론트엔드와 통신합니다.

## 폴더 구조

```
checklist-app/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── todoApi.js
│   │   ├── components/
│   │   │   ├── TodoInput.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── App.css
│   │   └── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── controllers/
│   │   └── todoController.js
│   ├── server.js
│   └── package.json
└── README.md
```

## 실행 방법

### 1. 백엔드 실행

```bash
cd backend
npm install
npm start
```

백엔드는 기본적으로 `http://localhost:4000`에서 실행됩니다.

### 2. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

프론트엔드는 Vite 개발 서버에서 실행되며, 기본적으로 `http://localhost:5173`에서 열립니다.

## 주요 기능

- 할 일 입력, 추가
- Enter 키로 추가
- 공백 입력 방지
- 완료/미완료 토글
- 삭제 기능
- 빈 목록 안내 문구
- 완료된 항목 취소선 및 흐린 색 표시
- 깔끔한 토스 스타일 UI

## API 엔드포인트

- `GET /api/todos` - 전체 할 일 목록 조회
- `POST /api/todos` - 새 할 일 추가
- `PATCH /api/todos/:id/toggle` - 완료 상태 토글
- `DELETE /api/todos/:id` - 할 일 삭제
