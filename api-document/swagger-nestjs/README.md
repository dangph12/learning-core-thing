# Trade-off: Các hướng làm API Document

## Cách sinh & quản lý OpenAPI Spec

| Tiêu chí | Decorators (`@nestjs/swagger` + `class-validator`) | Zod (`nestjs-zod` + CLI export) | Contract-first (`openapi.yaml` tách riêng) |
| :------- | :------------------------------------------------- | :------------------------------ | :----------------------------------------- |
| **Nguồn sự thật (SSOT)** | Bị lặp giữa TS type, `class-validator` và `@ApiProperty` | **1 schema Zod** = Validation + TS type + OpenAPI | File YAML/JSON là hợp đồng gốc |
| **Độ gọn của DTO / Code** | Dài, nhiều decorator gây loãng code | Rất gọn (`.omit()`, `.partial()` trực tiếp) | Controller sạch trơn, không dính decorator doc |
| **Tương thích công cụ build** | Phụ thuộc `emitDecoratorMetadata` (lỗi nếu chạy bằng `tsx`/`esbuild`) | Ít phụ thuộc metadata hơn, vẫn cần SWC/`tsc` cho Nest DI | Độc lập hoàn toàn với compiler/framework |
| **Đa ngôn ngữ / Lỗi validation** | Dễ tùy biến message tiếng Việt theo từng decorator | Mặc định tiếng Anh (Zod v4 chưa có locale `vi`, dùng `z.config({ customError })`) | Chỉ định contract, runtime tự chọn thư viện validate |
| **Phối hợp FE & BE** | BE code xong mới có doc | BE code xong hoặc chạy `openapi:export` để gửi spec | FE & BE chốt spec và làm song song ngay từ đầu |
| **Rủi ro lệch doc vs code** | Thấp | Thấp | Cao nếu không có CI validate / codegen |
| **Khi nào nên chọn** | Team quen style chuẩn NestJS + bật Swagger CLI plugin | App TypeScript / NestJS muốn dev nhanh, code sạch, 1 nguồn sự thật | API public hoặc nhiều team (FE, Mobile, Partner) dùng chung |

## Giao diện hiển thị OpenAPI Doc

| Tiêu chí | Swagger UI | Scalar |
| :------- | :--------- | :----- |
| **Mục đích** | Giao diện chuẩn cổ điển, đi kèm sẵn `@nestjs/swagger` | Giao diện hiện đại, gọn và dễ đọc hơn |
| **Ngôn ngữ từ khóa** | `string`, `minLength`, `example`... cố định tiếng Anh | Giữ nguyên từ khóa chuẩn OpenAPI tiếng Anh |
| **Vai trò trong NestJS** | Chỉ là UI (tách biệt với bước `SwaggerModule.createDocument`) | Chỉ là UI (vẫn cần `@nestjs/swagger` hoặc file `openapi.yaml` để có spec) |
| **Khi nào nên chọn** | Cần setup nhanh, không cài thêm package | Muốn trải nghiệm đọc doc & test API tốt hơn cho team |
