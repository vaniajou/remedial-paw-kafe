# Remedial Praktikum Pengembangan Aplikasi Web (PAW)
**Aplikasi Full-Stack Manajemen Menu & Stok Kafe**  
Nama: Evania Junia Amanda | NBI: 1462400170 | Teknik Informatika - UNTAG Surabaya

## Struktur Folder
- `remedial-api-kafe/` — Backend REST API (Express 5 + TypeORM + PostgreSQL + JWT)
- `remedial-web-kafe/` — Frontend SPA (SvelteKit 3 + Svelte 5 Runes + TypeScript)

## Cara Menjalankan

### 1. Persiapan Database PostgreSQL
Pastikan PostgreSQL 16 aktif, lalu buat database `kafe_db`:
```sql
CREATE DATABASE kafe_db;
```
Sesuaikan `DB_PASSWORD` di `remedial-api-kafe/.env` dengan password PostgreSQL lokal Anda.

### 2. Menjalankan Backend (`remedial-api-kafe`)
Buka Terminal 1:
```bash
cd remedial-api-kafe
npm install
npm run dev
```
Server berjalan di `http://localhost:4000`.

Buat akun admin pertama (Terminal baru):
```bash
curl -X POST http://localhost:4000/api/auth/register -H "Content-Type: application/json" -d "{\"email\":\"admin@kafe.com\",\"password\":\"rahasia123\"}"
```

### 3. Menjalankan Frontend (`remedial-web-kafe`)
Buka Terminal 2:
```bash
cd remedial-web-kafe
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`.

### 4. Type-Check & Build Produksi
```bash
cd remedial-web-kafe
npm run check
npm run build
```
