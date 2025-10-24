# 온도 관리 웹 애플리케이션 🌡️

React 기반의 실시간 온도 모니터링 및 제어 시스템입니다.

## 기능

- ✅ ON/OFF 온도 제어 (ON: +0.5°C/초, OFF: -0.3°C/초)
- ✅ 실시간 온도 그래프 (Chart.js)
- ✅ 목표 설정 (일별: 3일, 7일, 14일, 21일, 30일, 50일)
- ✅ 퀘스트 시스템
- ✅ 임계값 설정 및 알림
- ✅ 아이템 시스템 (에어컨 -20°C, 쿨러 -10°C, 선풍기 -5°C)
- ✅ 친구 목록 및 랭킹 시스템
- ✅ 설정 페이지

## Docker로 실행하기 🐳

### 방법 1: Docker Compose 사용 (권장)

```bash
# 이미지 빌드 및 컨테이너 실행
docker-compose up -d

# 중지
docker-compose down
```

브라우저에서 접속: http://localhost:8080

### 방법 2: Docker 명령어 직접 사용

```bash
# 이미지 빌드
docker build -t temperature-control-app .

# 컨테이너 실행
docker run -d -p 8080:80 --name temp-app temperature-control-app

# 중지
docker stop temp-app

# 삭제
docker rm temp-app
```

브라우저에서 접속: http://localhost:8080

## 일반 실행 방법 (Docker 없이)

### Python HTTP 서버 사용

```bash
python -m http.server 8000
```

브라우저에서 접속: http://localhost:8000

## 프로젝트 구조

```
.
├── index.html          # 메인 페이지 (온도 제어)
├── bbb.html           # 일별 목표 설정
├── mopo.html          # 퀘스트 선택
├── max.html           # 임계값 설정
├── fried.html         # 친구 목록
├── mopi.html          # 랭킹
├── qest.html          # 퀘스트 상세
├── src/
│   └── set.html       # 설정 페이지
├── Dockerfile         # Docker 이미지 빌드 설정
├── docker-compose.yml # Docker Compose 설정
└── nginx.conf         # Nginx 웹서버 설정
```

## 기술 스택

- **Frontend**: React 18, Babel (JSX 변환)
- **UI**: Tailwind CSS
- **차트**: Chart.js 4.4.0
- **스토리지**: LocalStorage (상태 저장)
- **서버**: Nginx (Docker), Python HTTP Server (로컬)

## 포트 설정

- Docker: 8080 (변경 가능: docker-compose.yml에서 포트 수정)
- 로컬: 8000 (Python 서버)

## 주요 기능 설명

### 온도 제어
- ON 상태: 초당 0.5도 상승
- OFF 상태: 초당 0.3도 하강
- 임계값 도달 시 자동 경고 및 종료

### 아이템 시스템
- 에어컨: 즉시 20도 감소
- 쿨러: 즉시 10도 감소
- 선풍기: 즉시 5도 감소

### 목표 시스템
- 일별 목표: 3/7/14/21/30/50일 선택 가능
- 퀘스트: 4가지 미션 선택

### 랭킹 시스템
- 친구들과 평균 온도 비교
- 낮은 온도 = 높은 순위

## 문제 해결

### Docker가 설치되지 않은 경우
1. [Docker 공식 사이트](https://www.docker.com/get-started)에서 다운로드
2. 설치 후 Docker Desktop 실행
3. `docker --version` 명령어로 설치 확인

### 포트가 이미 사용 중인 경우
docker-compose.yml 파일에서 포트 변경:
```yaml
ports:
  - "9090:80"  # 8080 대신 9090 사용
```

## 라이선스

MIT License
