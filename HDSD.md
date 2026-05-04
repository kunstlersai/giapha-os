# HDSD - Huong dan su dung UI trang Gia pha

Tai lieu nay mo ta toan bo tinh nang giao dien (UI) cua he thong `giapha-letan` theo vai tro nguoi dung.

## 1. Tong quan man hinh

- `/`: Trang gioi thieu, nut dang nhap/xem thong tin.
- `/login`: Dang nhap, dang ky tai khoan.
- `/dashboard`: Bang dieu huong nhanh (launchpad) + su kien 30 ngay toi.
- `/dashboard/members`: Khu vuc chinh de xem cay gia pha.
- `/dashboard/events`: Lich su kien (sinh nhat, ngay gio, su kien tuy chinh).
- `/dashboard/kinship`: Tra cuu danh xung giua 2 thanh vien.
- `/dashboard/stats`: Thong ke tong hop gia pha.
- `/dashboard/users`: Quan ly nguoi dung (chi Admin).
- `/dashboard/lineage`: Tinh/cap nhat thu tu gia pha (chi Admin).
- `/dashboard/data`: Sao luu va phuc hoi du lieu (chi Admin).

## 2. Dang nhap va quyen han

- He thong co 3 vai tro:
- `Admin`: Toan quyen (quan ly user, backup/restore, lineage, sua du lieu).
- `Editor`: Sua/bo sung thanh vien va quan he.
- `Member`: Chu yeu xem thong tin, khong sua du lieu.
- Tai khoan dang ky dau tien thuong duoc gan quyen Admin.

## 3. Dashboard (trang tong quan)

- Hien ngay duong lich + am lich hien tai.
- Card su kien sap toi (trong 30 ngay), bam de vao trang Su kien.
- Khu "Chuc nang chung":
- Cay gia pha.
- Tra cuu danh xung.
- Thong ke gia pha.
- Khu "Quan tri vien" (chi hien voi Admin):
- Quan ly nguoi dung.
- Thu tu gia pha.
- Sao luu & Phuc hoi.

## 4. Khu vuc Cay gia pha (`/dashboard/members`)

### 4.1 Chuyen doi kieu hien thi

- `Danh sach`: Bang/danh sach thanh vien.
- `So do cay`: Hien thi dang cay phu he.
- `Mindmap`: Hien thi dang ban do tu duy.
- `Bong bong`: Hien thi dang bubble map.

### 4.2 Chon goc cay

- O cac che do cay/mindmap/bong bong co bo chon `Root`.
- Dung de doi nguoi bat dau hien thi nhanh ho.

### 4.3 Danh sach thanh vien

- Tim kiem, loc, va xem nhanh thong tin.
- Mo chi tiet thanh vien qua modal.
- Neu co quyen sua (`Admin/Editor`) co the:
- Them thanh vien moi.
- Chinh sua thanh vien.
- Xoa thanh vien.
- Quan ly cac moi quan he (cha/me/con, vo/chong, nhan nuoi...).

### 4.4 Form thanh vien

- Cac nhom truong thong tin chinh:
- Ho ten, gioi tinh, ngay thang nam sinh.
- Thong tin mat/ngay gio (am lich).
- Avatar.
- Thong tin bo sung theo mau form.
- Co nut huy/quay lai danh sach.

## 5. Su kien gia pha (`/dashboard/events`)

### 5.1 Cac loai su kien

- `Sinh nhat`.
- `Ngay gio` (ho tro am lich).
- `Su kien tuy chinh`.

### 5.2 Tinh nang chinh

- Banner tong quan ngay hien tai (duong lich + am lich).
- Hien nhan "hom nay", "ngay mai", "x ngay nua", hoac su kien da qua.
- Tab loc:
- Tat ca.
- Sinh nhat.
- Ngay gio.
- Tuy chinh.
- Da qua.
- Checkbox:
- Hien/An sinh nhat cua nguoi da mat.
- Phan trang mem:
- Nut "Xem them" 20 su kien/lần.

### 5.3 Them/sua su kien tuy chinh

- Nut `Them su kien` de mo modal tao moi.
- Bam vao card su kien tuy chinh de sua.
- Sau khi luu, danh sach tu refresh.

## 6. Tra cuu danh xung (`/dashboard/kinship`)

- Chon 2 thanh vien.
- He thong tu tinh cach goi theo quan he gia toc.
- Huu ich de xac dinh xung ho (bac, chu, co, di, anh, em...).

## 7. Thong ke gia pha (`/dashboard/stats`)

- Tong quan so lieu toan he thong.
- Cac bieu do/chi so phan tich du lieu thanh vien va quan he.
- Dung cho viec theo doi co cau dong ho.

## 8. Quan ly nguoi dung (`/dashboard/users`) - Admin

### 8.1 Danh sach user

- Cot hien thi:
- Email.
- Vai tro (`admin/editor/member`).
- Trang thai (`da duyet`/`cho duyet`).
- Ngay tao.

### 8.2 Thao tac

- Doi vai tro user (tru chinh minh).
- Duyet/Khoa user.
- Xoa user.
- Tao user moi bang modal:
- Email.
- Mat khau (toi thieu 6 ky tu).
- Vai tro.
- Trang thai.

## 9. Thu tu gia pha (`/dashboard/lineage`) - Admin

- Tu dong tinh:
- `Generation` (doi thu).
- `Birth order` (thu tu sinh trong nhom anh chi em).
- `In-law` (dau/re).
- Co khu vuc preview truoc khi ap dung cap nhat.

## 10. Sao luu & Phuc hoi (`/dashboard/data`) - Admin

### 10.1 Xuat du lieu (Backup)

- Chon `Root` de xuat:
- Toan bo du lieu.
- Hoac chi 1 nhanh tu nguoi goc.
- Dinh dang xuat:
- `JSON`.
- `GEDCOM` (`.ged`).
- `CSV (Zip)`.

### 10.2 Nhap du lieu (Restore)

- Chap nhan file: `.json`, `.ged`, `.zip`.
- Khong ho tro restore truc tiep bang `.csv` roi (can dung file zip xuat tu he thong).
- Co modal canh bao xac nhan:
- Phuc hoi se ghi de/toan bo du lieu hien tai.
- Sau khi xong hien thong bao so luong ban ghi da nhap.

## 11. Modal chi tiet thanh vien

- Co the mo tu nhieu noi (so do, danh sach, su kien...).
- Hien thong tin tong hop cua nguoi duoc chon.
- Neu co quyen sua se co cac hanh dong lien quan.

## 12. Luu y su dung

- Khuyen nghi phan quyen ro:
- It Admin.
- Editor cho nguoi nhap lieu.
- Member cho nguoi chi xem.
- Thuong xuyen backup dinh ky truoc khi import lon.
- Kiem tra nhanh tren mobile:
- Thanh chuyen view.
- Modal.
- Nut thao tac chinh (Them, Luu, Huy, Xem them).
