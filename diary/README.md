# Cabin Diary REST API (Spring Boot 3.x)

---

## 1. 프로젝트 개요

React SPA에서 호출하는 일기(게시글) 관리용 REST API 서버입니다.  
회원 가입/로그인, 게시글(Diary = Post) CRUD, 댓글(Comment) 조회/작성 기능을 제공합니다.

**주요 특징:**
- RESTful API 설계 (복수형 리소스, HTTP 메서드로 행위 표현)
- 엔티티 직접 반환 금지 (모든 요청/응답은 DTO 사용)
- Spring Data JPA + JPQL 활용
- H2 in-memory 데이터베이스 사용
- 로그인 유지 기능 없음 (단순 memberId/비밀번호 검증만)

---

## 2. 사용 기술 스택

| 분류 | 기술 |
|------|------|
| **Backend Framework** | Spring Boot 3.4.12 |
| **Web** | Spring Web (REST API) |
| **Data Access** | Spring Data JPA |
| **Database** | H2 Database (in-memory) |
| **Utility** | Lombok |
| **Validation** | jakarta.validation (@NotBlank, @NotNull, @Size 등) |
| **Build Tool** | Gradle |
| **Java Version** | Java 17 |

---

## 3. 주요 도메인 설명

### 3-1. 엔티티 구조

#### Member (회원)
- **필드**: `memberNo` (PK), `memberId`, `email`, `password`, `name`, `createdAt`, `updatedAt`
- **관계**:
  - Member **1 : N** Diary (한 회원이 여러 게시글 작성)
  - Member **1 : N** Comment (한 회원이 여러 댓글 작성)

#### Diary (게시글/일기)
- **필드**: `diaryNo` (PK), `title`, `content`, `date`, `imagePath`, `member` (FK), `createdAt`, `updatedAt`
- **관계**:
  - Diary **N : 1** Member (게시글은 한 회원에 속함)
  - Diary **1 : N** Comment (한 게시글에 여러 댓글)

#### Comment (댓글)
- **필드**: `id` (PK), `content`, `post` (FK - Diary), `author` (FK - Member), `createdAt`, `updatedAt`
- **관계**:
  - Comment **N : 1** Diary (댓글은 한 게시글에 속함)
  - Comment **N : 1** Member (댓글은 한 회원이 작성)

### 3-2. 연관관계 다이어그램

```
Member (1) ──< (N) Diary
Member (1) ──< (N) Comment
Diary (1) ──< (N) Comment
```

### 3-3. JPQL 사용 위치

**DiaryRepository**에서 JPQL `@Query` 사용:

1. **전체 게시글 최신순 + 작성자 fetch join**
   ```java
   @Query("select d from Diary d join fetch d.member order by d.diaryNo desc")
   List<Diary> findAllWithMemberOrderByDiaryNoDesc();
   ```

2. **특정 회원의 게시글 최신순 조회**
   ```java
   @Query("select d from Diary d join fetch d.member where d.member.memberNo = :memberNo order by d.diaryNo desc")
   List<Diary> findAllByMemberNoWithMemberOrderByDiaryNoDesc(@Param("memberNo") Long memberNo);
   ```

3. **게시글 상세 조회 + 작성자 fetch join**
   ```java
   @Query("select d from Diary d join fetch d.member where d.diaryNo = :diaryNo")
   Optional<Diary> findByDiaryNoWithMember(@Param("diaryNo") Long diaryNo);
   ```

---

## 4. API 명세 (가장 중요)

### 4-1. 공통 사항

- **Base URL**: `http://localhost:8081`
- **Content-Type**: `application/json` (multipart/form-data는 파일 업로드 시)
- **에러 응답**: 모든 에러는 아래 JSON 구조로 반환

```json
{
  "timestamp": "2025-12-19T10:15:30",
  "status": 404,
  "error": "Not Found",
  "message": "Diary not found",
  "path": "/api/posts/1"
}
```

---

### 4-2. 회원 API

#### 4-2-1. 회원가입

| 항목 | 내용 |
|------|------|
| **Method** | `POST` |
| **URL** | `/api/members` |
| **Status** | `201 Created` |

**Request Body**:
```json
{
  "memberId": "cabin123",
  "email": "cabin@example.com",
  "password": "pass1234",
  "name": "Cabin User"
}
```

**Response Body** (201):
```json
{
  "memberNo": 1,
  "memberId": "cabin123",
  "email": "cabin@example.com",
  "name": "Cabin User",
  "createdAt": "2025-12-19T10:00:00"
}
```

**에러 케이스**:
- `400 Bad Request`: Validation 실패 (memberId, email, password, name 필수)
- `409 Conflict`: memberId 또는 email 중복

---

#### 4-2-2. 로그인 검증

| 항목 | 내용 |
|------|------|
| **Method** | `POST` |
| **URL** | `/api/members/login` |
| **Status** | `200 OK` (성공), `401 Unauthorized` (비밀번호 불일치), `404 Not Found` (회원 없음) |

**설명**: 세션/토큰 없이 **memberId + 비밀번호 일치 여부만** 검증

**Request Body**:
```json
{
  "memberId": "cabin123",
  "password": "pass1234"
}
```

**Response Body** (200):
```json
{
  "memberNo": 1,
  "memberId": "cabin123",
  "email": "cabin@example.com",
  "name": "Cabin User"
}
```

**에러 케이스**:
- `401 Unauthorized`: 비밀번호 불일치
- `404 Not Found`: memberId에 해당하는 회원 없음

---

#### 4-2-3. 회원 단건 조회

| 항목 | 내용 |
|------|------|
| **Method** | `GET` |
| **URL** | `/api/members/{id}` |
| **Status** | `200 OK` / `404 Not Found` |

**Response Body** (200):
```json
{
  "memberNo": 1,
  "memberId": "cabin123",
  "email": "cabin@example.com",
  "name": "Cabin User",
  "createdAt": "2025-12-19T10:00:00"
}
```

---

#### 4-2-4. 회원 수정

| 항목 | 내용 |
|------|------|
| **Method** | `PUT` |
| **URL** | `/api/members/{id}` |
| **Status** | `200 OK` / `404 Not Found` |

**Request Body**:
```json
{
  "name": "New Name",
  "password": "newpass1234"
}
```

**Response Body** (200): 회원가입 응답과 동일 구조

---

#### 4-2-5. 회원 삭제

| 항목 | 내용 |
|------|------|
| **Method** | `DELETE` |
| **URL** | `/api/members/{id}` |
| **Status** | `204 No Content` / `404 Not Found` |

---

#### 4-2-6. 특정 회원의 게시글 목록

| 항목 | 내용 |
|------|------|
| **Method** | `GET` |
| **URL** | `/api/members/{id}/posts` |
| **Status** | `200 OK` |

**Response Body**:
```json
[
  {
    "diaryNo": 3,
    "title": "겨울 산장 일기",
    "date": "2025-12-19",
    "memberNo": 1,
    "imagePath": "/uploads/winter.png",
    "createdAt": "2025-12-19T09:00:00"
  },
  {
    "diaryNo": 2,
    "title": "가을 산장 일기",
    "date": "2025-12-18",
    "memberNo": 1,
    "imagePath": null,
    "createdAt": "2025-12-18T15:00:00"
  }
]
```

---

### 4-3. 게시글(Post / Diary) API

#### 4-3-1. 게시글 목록 조회

| 항목 | 내용 |
|------|------|
| **Method** | `GET` |
| **URL** | `/api/posts` |
| **Query Parameters** | `memberNo` (선택) |
| **Status** | `200 OK` |

**설명**: 최신순 전체 조회, `memberNo` 쿼리 파라미터로 특정 회원 글만 조회 가능

**요청 예시**:
- `GET /api/posts` (전체)
- `GET /api/posts?memberNo=1` (특정 회원)

**Response Body**:
```json
[
  {
    "diaryNo": 3,
    "title": "겨울 산장 일기",
    "date": "2025-12-19",
    "memberNo": 1,
    "imagePath": "/uploads/winter.png",
    "createdAt": "2025-12-19T09:00:00"
  },
  {
    "diaryNo": 2,
    "title": "가을 산장 일기",
    "date": "2025-12-18",
    "memberNo": 1,
    "imagePath": null,
    "createdAt": "2025-12-18T15:00:00"
  }
]
```

---

#### 4-3-2. 게시글 단건 조회

| 항목 | 내용 |
|------|------|
| **Method** | `GET` |
| **URL** | `/api/posts/{id}` |
| **Status** | `200 OK` / `404 Not Found` |

**Response Body** (200):
```json
{
  "diaryNo": 3,
  "title": "겨울 산장 일기",
  "content": "눈 오는 날 산장에서의 기록...",
  "date": "2025-12-19",
  "memberNo": 1,
  "imagePath": "/uploads/winter.png",
  "createdAt": "2025-12-19T09:00:00",
  "updatedAt": "2025-12-19T09:30:00"
}
```

---

#### 4-3-3. 게시글 생성

| 항목 | 내용 |
|------|------|
| **Method** | `POST` |
| **URL** | `/api/posts` |
| **Content-Type** | `application/json` 또는 `multipart/form-data` |
| **Status** | `201 Created` |

**Request Body** (JSON):
```json
{
  "title": "겨울 산장 일기",
  "content": "눈 오는 날 산장에서의 기록...",
  "date": "2025-12-19",
  "memberNo": 1
}
```

**Request Body** (multipart/form-data - 파일 포함):
- `title`: "겨울 산장 일기"
- `content`: "눈 오는 날 산장에서의 기록..."
- `date`: "2025-12-19"
- `memberNo`: 1
- `upfile`: (파일)

**Response Body** (201): 게시글 단건 조회 응답과 동일 구조

**에러 케이스**:
- `400 Bad Request`: Validation 실패 (title, content, date, memberNo 필수)
- `404 Not Found`: memberNo에 해당하는 회원 없음

---

#### 4-3-4. 게시글 수정

| 항목 | 내용 |
|------|------|
| **Method** | `PUT` |
| **URL** | `/api/posts/{id}` |
| **Content-Type** | `application/json` 또는 `multipart/form-data` |
| **Status** | `200 OK` / `404 Not Found` |

**Request Body** (JSON):
```json
{
  "title": "수정된 제목",
  "content": "수정된 내용",
  "date": "2025-12-19",
  "imagePath": "/uploads/new.png"
}
```

**Response Body** (200): 게시글 단건 조회 응답과 동일 구조

---

#### 4-3-5. 게시글 일부 수정

| 항목 | 내용 |
|------|------|
| **Method** | `PATCH` |
| **URL** | `/api/posts/{id}` |
| **Content-Type** | `application/json` 또는 `multipart/form-data` |
| **Status** | `200 OK` / `404 Not Found` |

**Request Body** (일부 필드만):
```json
{
  "title": "제목만 수정"
}
```

**Response Body** (200): 게시글 단건 조회 응답과 동일 구조

---

#### 4-3-6. 게시글 삭제

| 항목 | 내용 |
|------|------|
| **Method** | `DELETE` |
| **URL** | `/api/posts/{id}` |
| **Status** | `204 No Content` / `404 Not Found` |

---

### 4-4. 댓글(Comment) API

#### 4-4-1. 댓글 목록 조회

| 항목 | 내용 |
|------|------|
| **Method** | `GET` |
| **URL** | `/api/posts/{postId}/comments` |
| **Status** | `200 OK` |

**Response Body**:
```json
[
  {
    "id": 1,
    "content": "멋진 산장이네요!",
    "memberNo": 2,
    "memberName": "Comment User",
    "createdAt": "2025-12-19T11:00:00"
  },
  {
    "id": 2,
    "content": "저도 가고 싶어요!",
    "memberNo": 3,
    "memberName": "Another User",
    "createdAt": "2025-12-19T11:30:00"
  }
]
```

---

#### 4-4-2. 댓글 생성

| 항목 | 내용 |
|------|------|
| **Method** | `POST` |
| **URL** | `/api/posts/{postId}/comments` |
| **Status** | `201 Created` |

**Request Body**:
```json
{
  "content": "멋진 산장이네요!",
  "memberNo": 2
}
```

**Response Body** (201):
```json
{
  "id": 1,
  "content": "멋진 산장이네요!",
  "memberNo": 2,
  "memberName": "Comment User",
  "createdAt": "2025-12-19T11:00:00"
}
```

**에러 케이스**:
- `400 Bad Request`: Validation 실패 (content, memberNo 필수)
- `404 Not Found`: postId 또는 memberNo에 해당하는 엔티티 없음

---

## 5. 실행 방법

### 5-1. Spring Boot 서버 실행

1. **프로젝트 루트로 이동**
   ```bash
   cd diary
   ```

2. **Gradle로 빌드 및 실행**
   ```bash
   # Windows
   .\gradlew.bat bootRun
   
   # Linux/Mac
   ./gradlew bootRun
   ```

3. **서버 기동 확인**
   - 콘솔에 "Started DiaryApplication" 메시지 확인
   - 브라우저에서 `http://localhost:8080/api/posts` 접속 시 빈 배열 `[]` 반환 확인

---

### 5-2. H2 콘솔 사용 시 접속 정보

1. **H2 콘솔 접속**
   - URL: `http://localhost:8081/h2-console`

2. **접속 정보 입력**
   - **저장한 설정**: `Generic H2 (Embedded)` 선택 (또는 직접 입력)
   - **JDBC URL**: `jdbc:h2:file:./data/diarydb` ← **정확히 이 값 입력** (파일 기반, 데이터 영구 저장)
   - **사용자명**: `sa`
   - **비밀번호**: **(빈 값, 아무것도 입력하지 않음)**
   - **드라이버 클래스**: `org.h2.Driver`

3. **연결 버튼 클릭**

**주의 사항**: 
- JDBC URL을 정확히 `jdbc:h2:file:./data/diarydb`로 입력하세요.
- 파일 기반 DB이므로 서버 재시작 후에도 데이터가 유지됩니다.
- `diary/data/` 폴더에 `diarydb.mv.db` 파일이 생성됩니다.

---

### 5-3. React 및 Spring 서버 실행 방법

#### 전체 실행 순서

**1단계: Spring Boot 서버 실행** (터미널 1)
```bash
cd diary
.\gradlew.bat bootRun
```
   - 서버가 `http://localhost:8081`에서 기동될 때까지 대기
- 콘솔에 "Started DiaryApplication" 메시지 확인

**2단계: React 개발 서버 실행** (터미널 2)
```bash
cd cabin-diary-app
npm install  # 최초 1회만
npm run dev
```
- React 앱이 `http://localhost:5173` (또는 다른 포트)에서 기동
- 콘솔에 "Local: http://localhost:5173" 메시지 확인

**3단계: 브라우저에서 React 앱 접속**
- `http://localhost:5173` 접속
- React에서 `/api/...` 호출 시 자동으로 Spring 서버(`http://localhost:8080`)로 프록시됨

---

#### React Proxy 설정 (vite.config.js)

React 프로젝트의 `vite.config.js`에 아래 설정이 있어야 CORS 없이 백엔드 API 호출 가능:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
```

**설명**:
- React에서 `fetch('/api/posts')` 호출 시 → `http://localhost:8081/api/posts`로 자동 프록시
- React에서 `/uploads/image.png` 접근 시 → `http://localhost:8081/uploads/image.png`로 자동 프록시
- CORS 에러 없이 개발 가능

---

## 6. application.yaml 설정 요약

```yaml
spring:
  datasource:
    url: jdbc:h2:file:./data/diarydb;MODE=MySQL;AUTO_SERVER=TRUE;AUTO_RECONNECT=TRUE
    driver-class-name: org.h2.Driver
    username: sa
    password:

  h2:
    console:
      enabled: true
      path: /h2-console

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        dialect: org.hibernate.dialect.H2Dialect
        format_sql: true

server:
  port: 8081

app:
  upload-dir: ./uploads
```

---

## 7. 주요 설계 포인트

- **RESTful URI**: `/api/members`, `/api/posts`, `/api/posts/{postId}/comments` 등 복수형 리소스 사용, 동사 URI 금지
- **HTTP 메서드**: GET(조회), POST(생성), PUT(전체 수정), PATCH(부분 수정), DELETE(삭제)
- **DTO 분리**: 모든 요청/응답은 DTO 사용, 엔티티 직접 반환 금지
- **Validation**: `@NotBlank`, `@NotNull`, `@Size` 등으로 요청 DTO 검증
- **예외 처리**: `@RestControllerAdvice GlobalExceptionHandler`로 통합 처리, `ErrorResponse` JSON 구조 통일
- **JPQL**: Spring Data JPA `@Query`로 fetch join 활용 (N+1 문제 방지)

---

이 문서는 Spring Boot 3.x REST API 과제 요구사항을 모두 충족합니다.
