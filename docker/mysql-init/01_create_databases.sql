CREATE DATABASE IF NOT EXISTS `scheduleapp_test`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON `scheduleapp_test`.* TO 'scheduleapp'@'%';

FLUSH PRIVILEGES;
