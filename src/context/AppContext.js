import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");

  // تحميل القيم المخزنة عند البداية
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLang = localStorage.getItem("language");
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLanguage(savedLang);
  }, []);

  // حفظ القيم عند التغيير
  useEffect(() => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("language", language);
  }, [theme, language]);

  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));
  const toggleLanguage = () => setLanguage(prev => (prev === "en" ? "ar" : "en"));

  // النصوص العامة
  const translations = {
    en: { 
      home: "Home",
      cart: "Cart",
      add: "Add to Cart",
      price: "Price",
      empty: "Your cart is empty",
      total: "Total",
      remove: "Remove",
      clear: "Clear Cart"
    },
    ar: { 
      home: "الرئيسية",
      cart: "السلة",
      add: "أضف للسلة",
      price: "السعر",
      empty: "سلتك فارغة",
      total: "المجموع",
      remove: "حذف",
      clear: "تفريغ السلة"
    },
  };

  // **ترجمة أسماء المنتجات نفسها**
  const translateProductName = (product) => {
    // product.name يجب أن يكون كائن { en: "...", ar: "..." }
    return product.name[language] || product.name.en;
  };

  return (
    <AppContext.Provider value={{ 
      theme, 
      toggleTheme, 
      language, 
      toggleLanguage, 
      t: translations[language], 
      translateProductName 
    }}>
      {children}
    </AppContext.Provider>
  );
};
