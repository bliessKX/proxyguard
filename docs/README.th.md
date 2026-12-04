<p align="center">
  <img src="../app-icon.png" alt="ProxyGuard" width="128" />
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="../README.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <a href="README.th.md">ไทย</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.fa.md">فارسی</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.el.md">Ελληνικά</a> ·
  <a href="README.ml.md">മലയാളം</a> ·
  <a href="README.ur-ROM.md">Roman Urdu</a> ·
  <a href="README.ro.md">Română</a> ·
  <a href="README.bg.md">Български</a>
</p>

<p align="center">
  <a href="https://github.com/bliessKX/proxyguard/releases"><img src="https://img.shields.io/github/v/release/bliessKX/proxyguard?style=flat-square" alt="Latest release" /></a>
  <img src="https://img.shields.io/github/stars/bliessKX/proxyguard?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows" alt="Platform: Windows" />
  <img src="https://img.shields.io/badge/stack-Tauri%202%20%7C%20Rust%20%7C%20React-orange?style=flat-square" alt="Tech stack" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License: MIT" />
</p>

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

# ProxyGuard — การ์ดเครือข่ายระดับโปรแกรมเมื่อการเชื่อมต่อขาออกผิดปกติ

ProxyGuard เป็นโปรแกรมพื้นหลังบน Windows ที่ตรวจสอบประเทศของ IP สาธารณะทุก 5 วินาที หากประเทศไม่อยู่ในรายการที่อนุญาต (มักจาก VPN หลุด) หรือตรวจสอบไม่ได้ จะเขียนกฎ Windows Firewall เพื่อบล็อกการเชื่อมต่อขาออกของโปรแกรมเป้าหมายและแจ้งเตือน เมื่อการเชื่อมต่อกลับมาจะลบกฎโดยอัตโนมัติ ค่าเริ่มต้นปกป้อง codex.exe และ claude.exe ตั้งแต่ 0.5.0 เพิ่ม exe ได้เอง และตั้งแต่ 0.5.2 รองรับอัปเดตอัตโนมัติพร้อมตรวจสอบลายเซ็น

> [!IMPORTANT]
> นี่คือแนวกันแบบ fail-closed ระดับโปรแกรม ไม่ใช่สวิตช์ระดับเคอร์เนลที่ไม่รั่วเลย การตรวจสอบทุก 5 วินาทีและการเขียนกฎใช้เวลา การเชื่อมต่อที่มีอยู่อาจไม่ถูกตัดทันที

---

## ฟีเจอร์

- ตรวจสอบและบล็อกอัตโนมัติ — ตรวจสอบ IP ทุก 5 วินาที สอบถามประเทศเมื่อ IP เปลี่ยนเท่านั้น บล็อกเมื่ออยู่นอกประเทศที่อนุญาตหรือตรวจสอบไม่ได้สองครั้ง
- กฎไฟร์วอลล์ระดับโปรแกรม — เขียนกฎ outbound สำหรับ codex.exe, claude.exe และ exe ที่เพิ่มเอง ลบอัตโนมัติเมื่อ恢复
- เพิ่มโปรแกรมเอง — เลือกไฟล์ เลือกจาก.process ที่ทำงาน หรือพิมพ์พาธเอง แต่ละตัวมีสวิตช์เป็นอิสระ
- สตาร์ทด้วยเขตเวลาของ出口 — ตั้งเฉพาะตัวแปร TZ ให้ process ลูก ไม่แก้เขตเวลาระบบ ไม่แตะรีจิสทรี หรือ DLL
- ทำงานพื้นหลังรบกวนน้อย — อนุญาต UAC ครั้งเดียวตอนติดตั้ง ทำงานด้วยงานที่สิทธิ์สูง ปิดหน้าต่างคือซ่อนในถาด
- อัปเดตอัตโนมัติแบบมีลายเซ็น — ตรวจสอบ GitHub Releases ตอนเริ่มต้น ดาวน์โหลด ตรวจลายเซ็น ติดตั้ง และรีสตาร์ท

## เริ่มต้นใช้งาน

### 1. ติดตั้ง

ดาวน์โหลด ProxyGuard_0.5.3_x64-setup.exe จาก Releases และกด "ใช่" ใน UAC เป็นการขอสิทธิ์ผู้ดูแลครั้งเดียว หลังติดตั้งโปรแกรมทำงานพื้นหลังและมีไอคอนในถาด

### 2. ประเทศที่อนุญาต

เลือกประเทศขาออกที่อนุญาตในแผงควบคุม (ค่าเริ่มต้น US) IP ที่อยู่นอกระเบียนถือว่าผิดปกติ

### 3. ลงทะเบียนโปรแกรมเป้าหมาย

รัน Codex หรือ Claude ครั้งหนึ่ง พาธจะถูกจดจำ เพิ่มโปรแกรมอื่นผ่าน "เรียกดู" รายการ.process หรือพิมพ์พาธเอง

### 4. สตาร์ทด้วยเขตเวลาของ出口

เมื่อการเชื่อมต่อเสถียร ปุ่มสตาร์ทด้วยเขตเวลาจะใช้งานได้ รายละเอียดดูที่หลักการทำงาน

| สวิตช์ | การทำงาน |
| --- | --- |
| บล็อกเมื่อขาดการเชื่อมต่อ | เขียนกฎ outbound เมื่อ出口ไม่อยู่ในรายการหรือตรวจสอบไม่ได้ ลบอัตโนมัติเมื่อฟื้นฟู |
| สตาร์ทด้วยเขตเวลา | อนุญาตให้สตาร์ทโปรแกรมผ่าน ProxyGuard ด้วยเขตเวลาของ出口 |

## หลักการทำงาน

การตรวจสอบ出口 — ทุก 5 วินาทีขอ IP จาก api.ipify.org สอบถามประเทศและเขตเวลา IANA จาก ipwho.is เฉพาะเมื่อ IP เปลี่ยน เมื่ออยู่นอกประเทศที่อนุญาตหรือตรวจสอบล้มเหลวสองครั้งจะเขียนกฎบล็อกทันที

ความเสถียร — อนุญาตสตาร์ทด้วยเขตเวลาหลังตรวจพบ IP เดียวกันในประเทศที่อนุญาตติดต่อกัน 3 ครั้ง รีเซ็ตเมื่อ IP เปลี่ยนหรือตรวจสอบล้มเหลว

เขตเวลา — ตั้งเฉพาะ TZ ให้ process ลูก (timezone.id จาก ipwho.is หรือเขตเวลาหลักของประเทศ) สตาร์ทผ่าน runas /trustlevel:0x20000 โดยไม่สืบทอดสิทธิ์ผู้ดูแล

วงจรชีวิต — ปิดหน้าต่างคือซ่อนในถาด "ออก" จะหยุดการปกป้องแต่กฎยังอยู่จนสตาร์ทครั้งถัดไป ตอนถอนการติดตั้งจะลบกฎก่อนลบงาน

## อัปเดตอัตโนมัติ

ตั้งแต่ 0.5.2 แอปตรวจสอบอัปเดตแบบเงียบตอนเริ่มต้น และมีปุ่มตรวจสอบในแผง เมื่อพบเวอร์ชันใหม่กดอัปเดตได้เลย ดาวน์โหลด ตรวจลายเซ็น minisign ติดตั้ง และรีสตาร์ท

แหล่งอัปเดต github.com/bliessKX/proxyguard/releases/latest/download/latest.json การติดตั้งเริ่มโดย demon ที่มีสิทธิ์ NSIS hook จะสร้างงานขึ้นใหม่ กฎไฟร์วอลล์ยังคงอยู่ระหว่างอัปเดต (fail-closed)

- [CHANGELOG](../CHANGELOG.md) · [English](README.en.md) · [简体中文](../README.md)

## คำถามที่พบบ่อย

<details>
<summary>อัปเดตจาก 0.5.0 ได้ไหม?</summary>

ไม่ได้ 0.5.0 ไม่มีตัวอัปเดต ต้องติดตั้ง 0.5.3 ด้วยตนเองครั้งหนึ่ง

</details>

<details>
<summary>ปิดหน้าต่างแล้วยังปกป้องอยู่ไหม?</summary>

อยู่ ปิดหน้าต่างคือซ่อนในถาด เฉพาะเมนู "ออก" ที่หยุด demons

</details>

<details>
<summary>การปลอมเขตเวลาเปลี่ยน IP ไหม?</summary>

ไม่ เปลี่ยนเฉพาะ TZ ของ process ลูก IP จริงและกฎของบริการไม่เปลี่ยน

</details>

<details>
<summary>ทำไม Claude Code (node.exe) ไม่ถูกบล็อก?</summary>

บล็อกตามพาธ exe CLI ที่รันด้วย node.exe ไม่ระบุตัวตนได้ และไม่บล็อก node.exe ทั่วระบบ

</details>

<details>
<summary>ตำแหน่งที่เก็บการตั้งค่า?</summary>

guard.json ใน AppData การอัปเดตและติดตั้งใหม่ไม่ลบการตั้งค่า

</details>

## มีส่วนร่วม

แจ้งปัญหาผ่าน Issues และปรับปรุงผ่าน Pull Requests ก่อนส่ง ให้รัน npm run build ทดสอบติดตั้ง/ถอน/อัปเดตบน Windows จริง และอย่าคอมมิตคีย์ส่วนตัว

## ข้อจำกัดความรับผิดชอบ

โปรเจกต์นี้มีไว้สำหรับการจัดการการตั้งค่าที่ถูกกฎหมายและการวินิจฉัยเครือข่าย ใช้ให้สอดคล้องกับกฎระเบียบและข้อกำหนดของบริการปลายทาง ผู้เขียนไม่รับประกันความเหมาะสมกับบริบทใดๆ และไม่ให้สิทธิ์หรือคีย์ของซอฟต์แวร์บุคคลที่สาม

## ใบอนุญาต

โปรเจกต์นี้ใช้[ใบอนุญาต MIT](../LICENSE)
