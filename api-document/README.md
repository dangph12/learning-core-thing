# API Document

Ghi chú và ví dụ thực hành cho phần **API Document** trong roadmap học tập:

- **API Protocol**: REST (HTTP/JSON), GraphQL, gRPC, WebSocket
- **OpenAPI / Swagger**: Chuẩn mô tả REST API bằng YAML/JSON, sinh tài liệu tương tác và test trực tiếp

## So sánh nhanh API Protocol

| Protocol      | Giao thức / Định dạng    | Khi nào nên dùng                                                         |
| :------------ | :----------------------- | :----------------------------------------------------------------------- |
| **REST**      | HTTP + JSON              | CRUD API phổ biến, dễ cache, hệ sinh thái lớn (OpenAPI/Swagger)          |
| **GraphQL**   | HTTP + JSON (1 endpoint) | Frontend cần lấy dữ liệu linh hoạt, tránh over-fetching / under-fetching |
| **gRPC**      | HTTP/2 + Protobuf        | Giao tiếp nội bộ giữa microservices cần tốc độ cao, contract chặt chẽ    |
| **WebSocket** | WS (2 chiều realtime)    | Chat, thông báo realtime, live tracking                                  |

## OpenAPI vs Swagger

- **OpenAPI Specification (OAS)**: Bộ **chuẩn** (file `.json` / `.yaml`) mô tả endpoints, request/response schemas, status codes, authentication, v.v. (hiện phổ biến là OAS 3.0 / 3.1).
- **Swagger**: Bộ **công cụ** xung quanh chuẩn OpenAPI (Swagger UI, Swagger Editor, Swagger Codegen).
- Trong **NestJS**, package `@nestjs/swagger` đọc decorators trong code TypeScript (Code-first) để tự động sinh OpenAPI JSON và host **Swagger UI**.

## Thực hành

- [swagger-nestjs](./swagger-nestjs/README.md) — Ví dụ NestJS CRUD API hoàn chỉnh với `@nestjs/swagger` (Books API, in-memory)
