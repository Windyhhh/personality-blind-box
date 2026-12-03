-- =============================================
-- 心测（mindtest）数据库初始化
-- Step 2：建库 + 基础结构（表由 TypeORM synchronize 自动创建）
-- 本文件只负责建库 + 种子数据示例
-- =============================================

CREATE DATABASE IF NOT EXISTS mindtest
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE mindtest;

-- 说明：
-- 1. 表结构由 TypeORM entity 自动生成（开发环境 synchronize=true）
-- 2. 题库种子数据见 seed-quiz.sql（P0 三款测试）
-- 3. 生产环境使用 migration（synchronize=false）

-- 快捷检查：登录 mysql 后执行
-- mysql -u root -p < init.sql