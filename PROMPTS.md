# PROMPTS.md

## Record of Prompts and Instructions to AI

---

### Initial Prompt

คุณคือผู้ช่วยเขียนโค้ดที่จะสร้าง REST API สำหรับ Todo List โดยใช้ Node.js Express และ TypeScript
ให้เลือกแนวทางที่เหมาะสมที่สุดเอง พร้อมอธิบายเหตุผลสั้นๆ

## ข้อกำหนดหลัก

1. ใช้ in-memory storage เท่านั้น ห้ามเชื่อมต่อฐานข้อมูลใดๆ
2. ทำ CRUD ครบถ้วน:
   - Create todo
   - Read todos (ทั้งหมด และทีละรายการด้วย id)
   - Update todo ด้วย id
   - Delete todo ด้วย id
3. มีการตรวจสอบข้อมูลที่รับเข้า (request validation) สำหรับ field ที่จำเป็น
4. ส่งคืน JSON พร้อม HTTP status ที่เหมาะสม
5. มี error handling กรณีข้อมูลไม่ถูกต้อง/ไม่พบรายการ
6. มีไฟล์เริ่มรันเซิร์ฟเวอร์ (เช่น index.ts) ที่ start ได้จริง
7. เปิดใช้ CORS
8. ใส่ตัวอย่างการเรียก API (curl หรือ HTTPie หรือ REST Client snippets) ใน README.md
9. **โครงสร้างโปรเจกต์ให้คุณออกแบบเอง** แต่ขอให้ชัดเจนและอธิบายเหตุผล

## สิ่งที่อยากได้จากคุณ (Output)

- โค้ดทั้งหมด แบ่งเป็นไฟล์-พาธที่ชัดเจน (เช่น `src/...` หรือรูปแบบที่คุณเลือก)
- คำอธิบายสั้นๆ ว่าทำไมเลือกสแต็ก/ไลบรารี/โครงสร้างนี้
- คำสั่งติดตั้งและรัน (npm/yarn/pnpm scripts)
- ตัวอย่าง request/response สำหรับทุก endpoint
- คอมเมนต์ในจุดสำคัญของโค้ด

## ข้อแนะนำเพิ่มเติม

- จะใช้ TypeScript
- จะเพิ่ม logging middleware, simple pagination/filter/sort หรือไม่ก็ได้
- จะเพิ่มชุดทดสอบ (เช่น Jest + Supertest) หรือไม่ก็ได้ ถ้าเพิ่มให้ใส่วิธีรันด้วย

## รูปแบบการตอบกลับ (สำคัญ)

1. เริ่มด้วยสรุปสแต็กและเหตุผลสั้นๆ
2. โชว์โครงสร้างไฟล์ (tree) ที่คุณออกแบบ
3. ปิดท้ายด้วย README.md (ครบ: install, run, example requests)

---

### Add README and PROMPTS

add README.md – with setup steps and example API calls file add PROMPTS.md – a record of your prompts and instructions to AI

---

### Pagination Feature Request

use paginate for get all to improve performance

---