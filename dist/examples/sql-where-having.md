---
title: SQL 的 WHERE 与 HAVING
tags:
  - SQL
  - 课程笔记
---

# SQL 的 WHERE 与 HAVING

想找出吃饭合计超过 400 元的用户？先筛出每笔吃饭记录，再到 [[#分组统计]] 算出每人的合计。

## 分组统计

假设 `expenses` 表每行记录一笔支出，包含用户编号 `user_id`、类别 `category` 和金额 `amount`。

```sql
SELECT user_id, SUM(amount) AS total
FROM expenses
WHERE category = '吃饭'
GROUP BY user_id
HAVING SUM(amount) > 400;
```

`WHERE` 先筛原始记录，`GROUP BY` 按用户分组，`HAVING` 再按每组的总金额筛选。

> [!question]- 自测：同一用户的两笔吃饭支出分别是 250 元和 180 元，都没超过 400 元。这个用户会被查出来吗？
> 会。两笔记录都符合 `WHERE` 的类别条件，合计 430 元后符合 `HAVING` 的金额条件。

改编自 DEV 开发入门 L05《数据库有什么用：表、SQL、索引和事务》。
