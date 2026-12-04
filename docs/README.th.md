# ProxyGuard — การ์ดเครือข่ายระดับโปรแกรมเมื่อการเชื่อมต่อขาออกผิดปกติ

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard เป็นโปรแกรมพื้นหลังบน Windows ที่ตรวจสอบประเทศของ IP สาธารณะทุก 5 วินาที หากประเทศไม่อยู่ในรายการที่อนุญาต (มักเกิดจาก VPN หลุด) หรือตรวจสอบไม่ได้ จะเขียนกฎ Windows Firewall เพื่อบล็อกการเชื่อมต่อขาออกของโปรแกรมเป้าหมายและแจ้งเตือน เมื่อการเชื่อมต่อกลับมาเป็นปกติจะลบกฎโดยอัตโนมัติ ตั้งแต่ 0.5.1 รองรับการอัปเดตอัตโนมัติพร้อมการตรวจสอบลายเซ็น

## 快速入门 / Quick start

1. ดาวน์โหลด `ProxyGuard_0.5.1_x64-setup.exe` จาก [Releases](https://github.com/bliessKX/proxyguard/releases/latest) และกด "ใช่" ใน UAC
2. เลือกประเทศขาออกที่อนุญาตในแผงควบคุม (ค่าเริ่มต้น: US)
3. เปิด Codex / Claude หนึ่งครั้ง หรือเพิ่ม `.exe` ที่ต้องการในส่วนเป้าหมาย

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
