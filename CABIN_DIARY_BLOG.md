# Cabin Diary 프로젝트 정리

## 목차
- [📋 프로젝트 개요](#-프로젝트-개요)
- [🛠️ 기술 스택](#️-기술-스택)
- [🏗️ 프로젝트 구조](#️-프로젝트-구조)
- [💡 핵심 구현 내용](#-핵심-구현-내용)
- [📚 학습 포인트](#-학습-포인트)
- [📌 결론](#-결론)

---

## 📋 프로젝트 개요

**Cabin Diary**는 React 기반의 감성적인 일기 작성 플랫폼으로, 따뜻한 오두막 컨셉의 UI/UX를 제공합니다. 처음에는 클라이언트 전용(로컬스토리지 기반)으로 구현되었지만, 이번 프로젝트에서는 Spring Boot를 활용한 RESTful API 서버를 구축하여 데이터 영속성과 확장성을 확보했습니다.

**프로젝트 기간**: 2025/12/17 ~ 2025/12/19

### 주요 변경사항
- ✅ **로컬스토리지 → 데이터베이스**: H2 파일 기반 DB로 데이터 영속성 확보
- ✅ **클라이언트 전용 → 클라이언트-서버 아키텍처**: RESTful API로 프론트엔드와 백엔드 분리
- ✅ **상태 관리 개선**: Context API에서 API 호출로 전환
- ✅ **데이터 검증 강화**: 서버 측 Validation 및 전역 예외 처리 구현
- ✅ **관계형 데이터 모델링**: JPA를 활용한 엔티티 연관관계 설계 (Member-Diary-Comment)
- ✅ **이미지 업로드 기능**: Multipart/form-data를 활용한 파일 업로드 구현
- ✅ **다양한 뷰 제공**: 캘린더 뷰, 갤러리 뷰, 리스트 뷰 등 다양한 일기 조회 방식

---

## 🛠️ 기술 스택

### Backend
- **Framework**: Spring Boot 3.4.12
- **Language**: Java 17
- **ORM**: Spring Data JPA
- **Database**: H2 Database (파일 기반)
- **Validation**: Jakarta Validation
- **Build Tool**: Gradle

### Frontend
- **Framework**: React 19.2.0
- **상태 관리**: Context API (AuthContext, DiaryContext)
- **스타일링**: Styled Components
- **라우팅**: React Router DOM 7.10.1
- **빌드 도구**: Vite 7.2.4

---

## 🏗️ 프로젝트 구조

### Backend (Spring Boot)

```
diary/
├── src/main/java/com/kh/diary/
│   ├── controller/              # REST API 컨트롤러
│   │   ├── DiaryController.java      # 일기 CRUD
│   │   ├── MemberController.java     # 회원 관리
│   │   ├── CommentController.java    # 댓글 관리
│   │   └── dto/                 # DTO 클래스
│   │       ├── request/         # 요청 DTO
│   │       │   ├── DiaryRequest.java
│   │       │   ├── MemberRequest.java
│   │       │   └── CommentRequest.java
│   │       └── response/        # 응답 DTO
│   │           └── PostResponse.java
│   ├── service/                 # 비즈니스 로직
│   │   ├── DiaryService.java
│   │   ├── DiaryServiceImpl.java
│   │   ├── MemberService.java
│   │   ├── MemberServiceImpl.java
│   │   ├── CommentService.java
│   │   └── CommentServiceImpl.java
│   ├── repository/              # 데이터 접근 계층
│   │   ├── DiaryRepository.java
│   │   ├── MemberRepository.java
│   │   └── CommentRepository.java
│   ├── entity/                  # JPA 엔티티
│   │   ├── Member.java
│   │   ├── Diary.java
│   │   ├── Comment.java
│   │   └── BaseTimeEntity.java  # 생성/수정 시간 공통 필드
│   ├── exception/               # 예외 처리
│   │   ├── GlobalExceptionHandler.java
│   │   ├── ApiException.java
│   │   ├── NotFoundException.java
│   │   ├── BadRequestException.java
│   │   ├── ConflictException.java
│   │   └── UnauthorizedException.java
│   └── config/                  # 설정 클래스
│       └── WebConfig.java        # CORS 설정
└── src/main/resources/
    ├── application.yaml         # 설정 파일
    └── uploads/                 # 업로드된 이미지 저장소
```

### Frontend (React)

```
cabin-diary-app/
├── src/
│   ├── components/              # 재사용 가능한 컴포넌트
│   │   ├── Diary/
│   │   │   ├── DiaryForm.jsx        # 일기 작성/수정 폼
│   │   │   ├── DiaryForm.styled.js
│   │   │   ├── DiaryItem.jsx        # 일기 목록 아이템
│   │   │   └── DiaryItem.styled.js
│   │   ├── Jar/
│   │   │   ├── GlassJar.jsx         # 유리병 시각화 컴포넌트
│   │   │   └── GlassJar.styled.js
│   │   └── Layout/
│   │       ├── Header.jsx            # 헤더 컴포넌트
│   │       ├── Layout.jsx           # 레이아웃 래퍼
│   │       └── Layout.styled.js
│   ├── pages/                  # 페이지 컴포넌트
│   │   ├── Home.jsx            # 메인 페이지 (유리병 뷰)
│   │   ├── CalendarPage.jsx    # 캘린더 뷰
│   │   ├── DiaryListPage.jsx   # 리스트 뷰
│   │   ├── GalleryPage.jsx     # 갤러리 뷰
│   │   ├── DiaryDetailPage.jsx # 일기 상세 페이지
│   │   ├── LoginPage.jsx       # 로그인
│   │   ├── RegisterPage.jsx   # 회원가입
│   │   ├── MyPage.jsx          # 마이페이지
│   │   └── NotFoundPage.jsx    # 404 페이지
│   ├── context/                # Context API 상태 관리
│   │   ├── AuthContext.jsx    # 인증 상태 관리
│   │   └── DiaryContext.jsx   # 일기 데이터 관리
│   ├── routes/                 # 라우팅 설정
│   │   ├── routes.jsx
│   │   └── routePaths.js
│   ├── App.jsx                 # 루트 컴포넌트
│   ├── main.jsx                # 진입점
│   └── index.css
├── public/
│   └── videos/
│       └── cabin-login.mp4     # 로그인 페이지 배경 비디오
├── package.json
└── vite.config.js              # Vite 설정 (프록시 포함)
```

### 전체 프로젝트 구조 (Monorepo)

```
cabin-diary-app완/
├── diary/                       # Backend (Spring Boot)
│   ├── src/main/java/com/kh/diary/
│   ├── src/main/resources/
│   ├── build.gradle
│   └── settings.gradle
├── cabin-diary-app/             # Frontend (React)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md                    # 통합 README
```

---

## 💡 핵심 구현 내용

### 1. JPA 엔티티 설계 및 연관관계 매핑

#### 엔티티 간 관계

```
Member (1) ────< (N) Diary
Member (1) ────< (N) Comment
Diary (1) ────< (N) Comment
```

#### 주요 엔티티 설명

**Member (회원)**
- `memberNo` (PK): 회원 번호
- `memberId`: 로그인 아이디 (Unique)
- `email`: 이메일 (Unique)
- `password`: 비밀번호
- `name`: 닉네임
- `createdAt`, `updatedAt`: 생성/수정 시간 (BaseTimeEntity 상속)

**Diary (일기)**
- `diaryNo` (PK): 일기 번호
- `title`: 제목
- `content`: 내용 (Lob 타입)
- `date`: 날짜 (YYYY-MM-DD 형식)
- `imagePath`: 이미지 경로
- `member` (FK): 작성자 (ManyToOne, LAZY)
- `createdAt`, `updatedAt`: 생성/수정 시간

**Comment (댓글)**
- `id` (PK): 댓글 번호
- `content`: 댓글 내용
- `post` (FK): 일기 (ManyToOne, LAZY)
- `author` (FK): 작성자 (ManyToOne, LAZY)
- `createdAt`, `updatedAt`: 생성/수정 시간

#### BaseTimeEntity (공통 필드)

```java
@MappedSuperclass
@Getter
public abstract class BaseTimeEntity {
    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
```

모든 엔티티가 `BaseTimeEntity`를 상속받아 생성/수정 시간을 자동으로 관리합니다.

---

### 2. RESTful API 설계

#### API 엔드포인트 구조

**일기 관리**

```
POST   /api/posts                    # 일기 생성 (JSON 또는 Multipart)
GET    /api/posts                    # 일기 전체 조회
GET    /api/posts?memberNo={id}      # 회원별 일기 조회
GET    /api/posts/{diaryNo}          # 일기 상세 조회
PUT    /api/posts/{diaryNo}          # 일기 전체 수정 (JSON 또는 Multipart)
PATCH  /api/posts/{diaryNo}          # 일기 부분 수정 (JSON 또는 Multipart)
DELETE /api/posts/{diaryNo}          # 일기 삭제
```

**회원 관리**

```
POST   /api/members                  # 회원가입
POST   /api/members/login            # 로그인
GET    /api/members/{memberNo}       # 회원 정보 조회
PUT    /api/members/{memberNo}       # 회원 정보 수정
DELETE /api/members/{memberNo}       # 회원 탈퇴
```

**댓글 관리**

```
GET    /api/posts/{diaryNo}/comments # 댓글 목록 조회
POST   /api/posts/{diaryNo}/comments # 댓글 작성
```

---

### 3. Multipart/form-data를 활용한 이미지 업로드

#### 🎯 JSON과 Multipart를 모두 지원하는 유연한 API 설계

일기 생성/수정 시 이미지가 있는 경우와 없는 경우를 모두 처리할 수 있도록, 같은 엔드포인트에서 `Content-Type`에 따라 다른 메서드가 호출되도록 설계했습니다.

**구현 방식:**

```java
// 1) JSON 생성 (이미지 없음)
@PostMapping(consumes = "application/json")
public ResponseEntity<PostResponse.Detail> createJson(
        @Valid @RequestBody DiaryRequest.Create request
) {
    Diary diary = diaryService.create(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(PostResponse.Detail.of(diary));
}

// 2) Multipart 생성 (이미지 포함)
@PostMapping(consumes = "multipart/form-data")
public ResponseEntity<PostResponse.Detail> createMultipart(
        @Valid @ModelAttribute DiaryRequest.Create request,
        @RequestPart(required = false) MultipartFile upfile
) throws IOException {
    saveFileAndSetPath(request, upfile);
    Diary diary = diaryService.create(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(PostResponse.Detail.of(diary));
}
```

**파일 저장 로직:**

```java
private void saveFileAndSetPath(DiaryRequest.Create request, MultipartFile upfile) 
        throws IOException {
    if (upfile == null || upfile.isEmpty()) {
        return; // 파일이 없으면 경로 설정 안 함
    }

    String absolutePath = getUploadDir();
    File dir = new File(absolutePath);
    if (!dir.exists()) {
        dir.mkdirs(); // 디렉토리 자동 생성
    }

    String originalFilename = upfile.getOriginalFilename();
    File file = new File(dir, originalFilename);
    upfile.transferTo(file);
    
    request.setImagePath("/uploads/" + originalFilename);
}
```

**주요 특징:**
- ✅ **유연한 요청 처리**: JSON과 Multipart 모두 지원
- ✅ **자동 디렉토리 생성**: 업로드 디렉토리가 없으면 자동 생성
- ✅ **파일 크기 제한**: `application.yaml`에서 최대 10MB로 설정
- ✅ **경로 관리**: 상대 경로를 절대 경로로 자동 변환

---

### 4. 프론트엔드 연동 및 Context API 활용

#### 🎯 Context API를 활용한 전역 상태 관리

**기존 (로컬스토리지)**

```javascript
// 로컬스토리지에 직접 저장
const addEntry = (entry) => {
  setEntries([...entries, entry])
  localStorage.setItem('diaryEntries', JSON.stringify(entries))
}
```

**변경 후 (RESTful API 호출)**

```javascript
// AuthContext.jsx
const register = async (loginId, nickname, password, email) => {
  const response = await apiCall('/api/members', {
    method: 'POST',
    body: JSON.stringify({
      memberId: trimmedId,
      name: trimmedNickname,
      password,
      email: trimmedEmail || trimmedId + '@example.com',
    }),
  })
  
  const newUser = {
    memberNo: response.memberNo,
    memberId: response.memberId,
    loginId: response.memberId,
    nickname: response.name,
    email: response.email,
  }
  
  setUser(newUser) // Context에 사용자 정보 저장
}

// DiaryContext.jsx
const addEntry = async (title, content, date, file) => {
  if (!user || !user.memberNo) return

  let response
  if (file) {
    // Multipart 요청
    const fd = new FormData()
    fd.append('title', title)
    fd.append('content', content)
    fd.append('date', date)
    fd.append('memberNo', String(user.memberNo))
    fd.append('upfile', file)

    response = await apiCall('/api/posts', {
      method: 'POST',
      body: fd,
    })
  } else {
    // JSON 요청
    response = await apiCall('/api/posts', {
      method: 'POST',
      body: JSON.stringify({
        title,
        content,
        date,
        memberNo: user.memberNo,
      }),
    })
  }

  // 목록 새로고침
  await loadEntries()
}
```

**주요 개선사항:**
- ✅ **API 호출 헬퍼 함수**: `apiCall` 함수로 일관된 에러 처리
- ✅ **FormData 지원**: 이미지 업로드를 위한 FormData 처리
- ✅ **자동 새로고침**: 데이터 변경 후 목록 자동 갱신
- ✅ **에러 처리**: 네트워크 에러 및 서버 에러 처리

---

### 5. 전역 예외 처리 및 검증

#### 🎯 일관된 에러 응답 형식

**GlobalExceptionHandler**

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ErrorResponse> handleApiException(
            ApiException e, HttpServletRequest request) {
        HttpStatus status = e.getStatus();
        return ResponseEntity.status(status).body(
            ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(status.value())
                .error(status.getReasonPhrase())
                .message(e.getMessage())
                .path(request.getRequestURI())
                .build()
        );
    }

    @ExceptionHandler(NumberFormatException.class)
    public ResponseEntity<ErrorResponse> handleNumberFormatException(
            NumberFormatException e, HttpServletRequest request) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
            ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.BAD_REQUEST.value())
                .error(HttpStatus.BAD_REQUEST.getReasonPhrase())
                .message("잘못된 숫자 형식입니다: " + e.getMessage())
                .path(request.getRequestURI())
                .build()
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(
            MethodArgumentNotValidException e, HttpServletRequest request) {
        FieldError fe = e.getBindingResult().getFieldError();
        String message = (fe != null) 
            ? (fe.getField() + ": " + fe.getDefaultMessage()) 
            : "Validation failed";

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
            ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.BAD_REQUEST.value())
                .error(HttpStatus.BAD_REQUEST.getReasonPhrase())
                .message(message)
                .path(request.getRequestURI())
                .build()
        );
    }
}
```

**커스텀 예외 클래스**

```java
// NotFoundException
public class NotFoundException extends ApiException {
    public NotFoundException(String message) {
        super(HttpStatus.NOT_FOUND, message);
    }
}

// ConflictException (중복 체크)
public class ConflictException extends ApiException {
    public ConflictException(String message) {
        super(HttpStatus.CONFLICT, message);
    }
}

// UnauthorizedException (인증 실패)
public class UnauthorizedException extends ApiException {
    public UnauthorizedException(String message) {
        super(HttpStatus.UNAUTHORIZED, message);
    }
}
```

**DTO 검증**

```java
@Getter
@Setter
public static class Signup {
    @NotBlank
    @Size(min = 4, max = 200)
    private String memberId;

    @NotBlank
    @Size(max = 200)
    private String email;

    @NotBlank
    @Size(min = 4, max = 200)
    private String password;

    @NotBlank
    @Size(max = 100)
    private String name;
}
```

---

### 6. 다양한 뷰 제공 (캘린더, 갤러리, 리스트)

#### 🎯 사용자 경험 향상을 위한 다양한 일기 조회 방식

**캘린더 뷰 (CalendarPage.jsx)**
- 월별 일기 조회
- 날짜별 일기 개수 표시
- 선택한 날짜의 일기 목록 표시
- 로컬스토리지에 선택 상태 저장

**갤러리 뷰 (GalleryPage.jsx)**
- 이미지가 있는 일기만 카드 형태로 표시
- 그리드 레이아웃으로 시각적 조회

**리스트 뷰 (DiaryListPage.jsx)**
- 모든 일기를 리스트 형태로 표시
- 제목, 날짜, 미리보기 제공

**홈 페이지 (Home.jsx)**
- 유리병 시각화 컴포넌트 (GlassJar)
- 월별 일기 개수를 유리구슬로 표현
- 최근 일기 목록 표시

---

### 7. CORS 설정 및 프록시 구성

#### 🎯 개발 환경 최적화

**백엔드 CORS 설정 (WebConfig.java)**

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173") // Vite 기본 포트
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

**프론트엔드 프록시 설정 (vite.config.js)**

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
    },
  },
})
```

이를 통해 프론트엔드에서 `/api/posts`로 요청하면 자동으로 `http://localhost:8081/api/posts`로 프록시됩니다.

---

## 📚 학습 포인트

### 1. JPA 연관관계 매핑
- **@OneToMany, @ManyToOne**: 양방향 연관관계 설정
- **LAZY Loading**: 성능 최적화를 위한 지연 로딩
- **JPQL 쿼리**: 복잡한 조회를 위한 `@Query` 활용

### 2. DTO 패턴
- **엔티티와 API 계약 분리**: 엔티티를 직접 반환하지 않고 DTO 사용
- **Request/Response 분리**: 요청과 응답을 별도 DTO로 관리
- **Builder 패턴**: Lombok을 활용한 객체 생성

### 3. RESTful API 설계
- **HTTP 메서드 활용**: GET, POST, PUT, PATCH, DELETE 적절한 사용
- **상태 코드**: 200, 201, 204, 400, 404, 500 등 적절한 상태 코드 반환
- **리소스 중심 설계**: `/api/posts`, `/api/members` 등 명확한 리소스 경로

### 4. 전역 예외 처리
- **@RestControllerAdvice**: 모든 컨트롤러의 예외를 한 곳에서 처리
- **커스텀 예외 클래스**: 비즈니스 로직에 맞는 예외 정의
- **일관된 에러 응답**: 모든 에러를 동일한 형식으로 반환

### 5. 트랜잭션 관리
- **@Transactional**: 데이터 일관성 보장
- **readOnly 옵션**: 조회 전용 메서드에 성능 최적화

### 6. 파일 업로드 처리
- **MultipartFile**: Spring의 파일 업로드 처리
- **FormData**: 프론트엔드에서 파일 전송
- **파일 경로 관리**: 상대 경로와 절대 경로 처리

### 7. Context API 활용
- **전역 상태 관리**: AuthContext, DiaryContext로 상태 분리
- **API 호출 중앙화**: Context 내에서 모든 API 호출 관리
- **에러 처리**: Context 레벨에서 에러 처리 및 사용자 피드백

### 8. 프론트엔드 최적화
- **Vite 프록시**: 개발 환경에서 CORS 문제 해결
- **로컬스토리지 활용**: 사용자 설정 및 상태 저장
- **Styled Components**: 컴포넌트별 스타일 관리

---

## 📌 결론

클라이언트 전용 애플리케이션을 RESTful API 서버로 전환하면서 다음과 같은 성과를 얻었습니다:

### ✅ 데이터 영속성
- H2 파일 기반 데이터베이스로 데이터 영구 저장
- 서버 재시작 후에도 데이터 유지

### ✅ 확장성
- 멀티 유저 환경 지원
- 회원별 일기 관리
- 댓글 기능 추가

### ✅ 보안
- 서버 측 검증 및 예외 처리
- 비밀번호 검증 로직
- 중복 체크 (아이디, 이메일)

### ✅ 유지보수성
- 계층화된 아키텍처 (Controller-Service-Repository)
- DTO 패턴으로 엔티티와 API 계약 분리
- 전역 예외 처리로 일관된 에러 응답

### ✅ 사용자 경험
- 다양한 뷰 제공 (캘린더, 갤러리, 리스트)
- 이미지 업로드 기능
- 반응형 UI/UX

### ✅ 개발 경험
- Context API로 상태 관리 단순화
- Vite 프록시로 개발 환경 최적화
- Styled Components로 스타일 관리

이번 프로젝트를 통해 Spring Boot와 JPA를 활용한 백엔드 개발의 전반적인 흐름을 학습할 수 있었고, 프론트엔드와 백엔드가 분리된 환경에서의 협업 방식을 경험할 수 있었습니다. 특히 Multipart/form-data 처리, 전역 예외 처리, JPA 연관관계 매핑 등 실무에서 자주 사용되는 기술들을 직접 구현해보면서 이해도를 높일 수 있었습니다.

---

## 🔗 API 명세

### 회원 관련

#### 회원가입
```
POST /api/members
Content-Type: application/json

{
  "memberId": "user123",
  "password": "password123",
  "name": "일기작성자",
  "email": "user@example.com"
}

응답: 201 Created
{
  "memberNo": 1,
  "memberId": "user123",
  "name": "일기작성자",
  "email": "user@example.com",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

#### 로그인
```
POST /api/members/login
Content-Type: application/json

{
  "memberId": "user123",
  "password": "password123"
}

응답: 200 OK
{
  "memberNo": 1,
  "memberId": "user123",
  "name": "일기작성자",
  "email": "user@example.com",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

### 일기 관련

#### 일기 생성 (JSON)
```
POST /api/posts
Content-Type: application/json

{
  "memberNo": 1,
  "title": "오늘의 일기",
  "content": "오늘은 좋은 하루였어요.",
  "date": "2024-01-15"
}

응답: 201 Created
{
  "diaryNo": 1,
  "title": "오늘의 일기",
  "content": "오늘은 좋은 하루였어요.",
  "date": "2024-01-15",
  "imagePath": null,
  "memberNo": 1,
  "memberId": "user123",
  "nickname": "일기작성자",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

#### 일기 생성 (Multipart - 이미지 포함)
```
POST /api/posts
Content-Type: multipart/form-data

title: 오늘의 일기
content: 오늘은 좋은 하루였어요.
date: 2024-01-15
memberNo: 1
upfile: [이미지 파일]

응답: 201 Created
{
  "diaryNo": 1,
  "title": "오늘의 일기",
  "content": "오늘은 좋은 하루였어요.",
  "date": "2024-01-15",
  "imagePath": "/uploads/image.jpg",
  "memberNo": 1,
  "memberId": "user123",
  "nickname": "일기작성자",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

#### 일기 조회
```
GET /api/posts
GET /api/posts?memberNo=1
GET /api/posts/{diaryNo}

응답: 200 OK
[
  {
    "diaryNo": 1,
    "title": "오늘의 일기",
    "content": "오늘은 좋은 하루였어요.",
    "date": "2024-01-15",
    "imagePath": "/uploads/image.jpg",
    "memberNo": 1,
    "memberId": "user123",
    "nickname": "일기작성자",
    "createdAt": "2024-01-15T10:30:00",
    "updatedAt": "2024-01-15T10:30:00"
  }
]
```

### 댓글 관련

#### 댓글 조회
```
GET /api/posts/{diaryNo}/comments

응답: 200 OK
[
  {
    "id": 1,
    "content": "좋은 일기네요!",
    "authorNo": 2,
    "authorId": "commenter",
    "authorName": "댓글러",
    "createdAt": "2024-01-15T11:00:00"
  }
]
```

#### 댓글 작성
```
POST /api/posts/{diaryNo}/comments
Content-Type: application/json

{
  "memberNo": 2,
  "content": "좋은 일기네요!"
}

응답: 201 Created
{
  "id": 1,
  "content": "좋은 일기네요!",
  "authorNo": 2,
  "authorId": "commenter",
  "authorName": "댓글러",
  "createdAt": "2024-01-15T11:00:00"
}
```

---

**프로젝트 완료일**: 2025/12/19  
**작성자**: Cabin Diary 개발팀




