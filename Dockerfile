# 베이스 이미지로 nginx 사용
FROM nginx:alpine

# 작업 디렉토리 설정
WORKDIR /usr/share/nginx/html

# 기존 nginx 기본 파일 제거
RUN rm -rf ./*

# 프로젝트 파일 복사
COPY index.html .
COPY bbb.html .
COPY mopo.html .
COPY max.html .
COPY fried.html .
COPY mopi.html .
COPY qest.html .
COPY src/ ./src/

# nginx 설정 파일 복사
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 포트 80 노출
EXPOSE 80

# nginx 실행
CMD ["nginx", "-g", "daemon off;"]
