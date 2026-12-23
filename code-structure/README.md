# Code Structure

- [n-tiers.md](./n-tiers.md) — Chia theo tầng kỹ thuật (Controller -> Service -> Repository)
- [modular-monolith.md](./modular-monolith.md) — Chia theo domain, giao tiếp qua public function
- [vertical-slice.md](./vertical-slice.md) — Chia thẳng theo từng use-case/tính năng

| Tiêu chí                    | N-Tiers                       | Modular Monolith                 | Vertical Slice                                     |
| :-------------------------- | :---------------------------- | :------------------------------- | :------------------------------------------------- |
| Cách chia folder            | Theo **layer** kỹ thuật       | Theo **domain**                  | Theo **use-case / feature**                        |
| Coupling giữa các tính năng | Cao (dùng chung service/repo) | Thấp giữa các domain             | Rất thấp giữa các use-case                         |
| Boilerplate / nhảy file     | Nhiều                         | Trung bình                       | Ít nhất                                            |
| Khi nào dùng                | App nhỏ, CRUD đơn giản        | App trung bình–lớn, nhiều domain | App nhiều use-case độc lập, CQRS, phát triển nhanh |
