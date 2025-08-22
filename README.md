# Simple React Store / متجر بسيط بـ React

## 🌐 Project Description / وصف المشروع

**English:**  
A simple e-commerce store built with React. Users can browse products, add them to the shopping cart, and toggle between light and dark mode. The project uses Context API for state management.

**العربية:**  
متجر إلكتروني بسيط مبني بـ React. يمكن للمستخدم تصفح المنتجات وإضافتها إلى السلة والتبديل بين الوضع الفاتح والداكن. يستخدم المشروع Context API لإدارة الحالة.

---

## 🎨 Features / المميزات

- Browse products easily / تصفح المنتجات بسهولة  
- Add items to the cart / إضافة المنتجات إلى السلة  
- Manage cart state with Context API / إدارة حالة السلة باستخدام Context API  
- Dark Mode / الوضع الداكن  
- Responsive design / تصميم متجاوب  

---

## 🖼️ Screenshots / صور المشروع

**Light Mode / الوضع الفاتح**  
![Light Mode](screenshots/light-mode.png)

**Dark Mode / الوضع الداكن**  
![Dark Mode](screenshots/dark-mode.png)

> ضع صورك في مجلد `screenshots` أو استبدل الروابط بالصور الحقيقية.

---

## ⚙️ Technologies / التقنيات

- React (Components, Hooks, Context API)  
- CSS / SCSS  
- Dark Mode Toggle  

---

## 🛠️ How to Run / كيفية التشغيل

```bash
# Clone the repository / استنساخ المشروع
git clone https://github.com/username/repo-name.git

# Go to project folder / ادخل مجلد المشروع
cd repo-name

# Install dependencies / تثبيت الحزم
npm install

# Run the project / تشغيل المشروع
npm start
Project Structure
src/
├─ components/      # Components / مكونات التطبيق
│  ├─ Navbar.js
│  ├─ ProductCard.js
│  └─ Cart.js
├─ context/         # Context API / إدارة الحالة
│  └─ CartContext.js
├─ pages/           # Pages / صفحات التطبيق
│  ├─ Home.js
│  └─ Products.js
├─ styles/          # CSS / التنسيقات
│  └─ main.css
├─ App.js           # Main App / الملف الرئيسي
└─ index.js         # Entry Point / نقطة البداية
