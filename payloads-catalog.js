/* AFTERGLOW Unified Payload Catalog (Binary & ELF payloads mapped to /payloads/) */
var PAYLOADS_CATALOG = [
  // System Tools
  { id: "ftp", name: "PS4 FTP Server", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-ftp.bin", desc: "فعال‌سازی سرور FTP برای انتقال فایل و بازی بین کامپیوتر و حافظه داخلی کنسول." },
  { id: "dbrebuilder", name: "Database Rebuilder v0.2", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/db-rebuilder-v0.2.bin", desc: "بازسازی دیتابیس FPKG و بازگرداندن آیکون بازی‌های نصب‌شده به صفحه اصلی." },
  { id: "app2usb", name: "App2USB", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-app2usb.bin", desc: "انتقال بازی‌های نصب‌شده به هارد اکسترنال USB برای آزادسازی فضای داخلی." },
  { id: "appdumper", name: "Game / App Dumper", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-app-dumper.bin", desc: "دامپ کردن دیسک یا بازی‌های نصب‌شده روی حافظه USB جهت ساخت FPKG." },
  { id: "backup", name: "System & Save Backup", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-backup.bin", desc: "تهیه نسخه پشتیبان از دیتابیس، تروفی‌ها و سیوهای کاربران روی USB." },
  { id: "restore", name: "System & Save Restore", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-restore.bin", desc: "بازگردانی فایل‌های پشتیبان از حافظه USB به کنسول." },
  { id: "disableupdates", name: "Disable System Updates", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-disable-updates.bin", desc: "مسدودسازی دائمی دانلود و نصب آپدیت‌های رسمی سیستم‌عامل سونی." },
  { id: "enableupdates", name: "Enable System Updates", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-enable-updates.bin", desc: "فعال‌سازی مجدد قابلیت بررسی و دریافت آپدیت سیستم‌عامل." },
  { id: "historyblocker", name: "Browser History Blocker", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-history-blocker.bin", desc: "جلوگیری از باز شدن خودکار آخرین صفحه بازدیدشده هنگام ورود به مرورگر PS4." },
  { id: "rifrenamer", name: "RIF Renamer", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-rif-renamer.bin", desc: "تبدیل لایسنس‌های RIF به Fake RIF برای اجرای بدون مشکل محتواها." },
  { id: "webrte", name: "WebRTE (Cheats Engine)", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/WebRTE.bin", desc: "فعال‌سازی سرویس ارتباطی برای اعمال کد تقلب و ترینر بازی‌ها از طریق مرورگر." },
  { id: "ps4debug", name: "PS4Debug NG v1.3.4", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4debug-ng_v1.3.4.bin", desc: "ابزار دیباگ پیشرفته، مدیریت حافظه، تروفی‌ها و فعال‌سازی آفلاین اکانت." },
  { id: "elfldr", name: "ELF Loader Server (Port 9021)", category: "tools", fw: "4.71 – 14.02", file: "payloads/Bins/elfldr.elf", desc: "اجرای سرور دریافت فایل‌های ELF روی پورت 9021." },
  { id: "websrv", name: "PS4 Local WebSrv", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-websrv.bin", desc: "راه‌اندازی وب‌سرور محلی روی پورت 80 خود کنسول PS4." },
  { id: "southbridge", name: "Southbridge Detector", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-southbridge-detector.bin", desc: "تشخیص مدل چیپ Southbridge کنسول (ضروری قبل از نصب لینوکس)." },
  { id: "pupdecrypt", name: "PUP Firmware Decryptor", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-pup-decrypt.bin", desc: "استخراج و رمزگشایی فایل‌های آپدیت PUP روی حافظه اکسترنال." },
  { id: "kerneldumper", name: "Kernel Dumper", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-kernel-dumper.bin", desc: "دامپ کامل کرنل کنسول روی حافظه USB برای توسعه‌دهندگان." },
  { id: "moduledumper", name: "Module Dumper", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-module-dumper.bin", desc: "استخراج ماژول‌های سیستمی رمزگشایی‌شده کنسول." },
  { id: "disableaslr", name: "Disable ASLR", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-disable-aslr.bin", desc: "غیرفعال‌سازی تصادفی‌سازی فضای آدرس حافظه (ASLR) جهت دیباگ." },
  { id: "permuart", name: "Permanent UART", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-permanent-uart.bin", desc: "فعال‌سازی خروجی سریال UART روی برد کنسول." },
  { id: "exitidu", name: "Exit IDU / Kiosk Mode", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/ps4-exit-idu.bin", desc: "خارج کردن کنسول‌های نمایشگاهی از حالت IDU/Demo." },
  { id: "fakesignin", name: "NP Fake Sign-In (ELF)", category: "tools", fw: "4.73 – 14.02", file: "payloads/Bins/np-fake-signin-ps4.elf", desc: "شبیه‌سازی ورود به شبکه PSN برای برنامه‌های نیازمند وضعیت آنلاین." },

  // Homebrew Installers
  { id: "apollo", name: "Apollo Save Tool v2.3.2", category: "homebrew", fw: "4.73 – 14.02", file: "payloads/Homebrew/ApolloSaveToolv232.bin", desc: "نصب مستقیم برنامه مدیریت، رمزگشایی و ویرایش سیوهای بازی روی PS4." },
  { id: "itemzflow", name: "Itemzflow Game Manager v1.09", category: "homebrew", fw: "4.73 – 14.02", file: "payloads/Homebrew/PS4-Itemzflow-v109.bin", desc: "نصب لانچر حرفه‌ای بازی‌ها، دامپر و مدیریت فایل‌های FPKG." },
  { id: "xplorer", name: "PS4-Xplorer v2.10", category: "homebrew", fw: "4.73 – 14.02", file: "payloads/Homebrew/PS4-Xplorer-210.bin", desc: "نصب فایل‌منیجر کامل برای مدیریت پوشه‌های داخلی و USB کنسول." },
  { id: "onlinestore", name: "Homebrew Store Installer", category: "homebrew", fw: "4.73 – 14.02", file: "payloads/Homebrew/online-store-installer.bin", desc: "نصب فروشگاه هوم‌برو برای دانلود مستقیم برنامه‌ها روی کنسول." },
  { id: "psvue124", name: "PS Vue 1.24 Installer", category: "homebrew", fw: "4.73 – 14.02", file: "payloads/Homebrew/PlayStationVue-124-installer.bin", desc: "نصب بسته PlayStation Vue نسخه 1.24." },

  // Fan Thresholds
  { id: "fan60", name: "Fan Threshold 60°C (حداکثر خنک‌کنندگی)", category: "fan", fw: "4.73 – 14.02", file: "payloads/Bins/fan-thresholds/ps4-fan-threshold60.bin", desc: "تنظیم آستانه شروع دور بالای فن روی ۶۰ درجه سانتی‌گراد (مناسب کنسول‌های داغ)." },
  { id: "fan70", name: "Fan Threshold 70°C (متعادل و پیشنهادی)", category: "fan", fw: "4.73 – 14.02", file: "payloads/Bins/fan-thresholds/ps4-fan-threshold70.bin", desc: "تنظیم آستانه دمای فن روی ۷۰ درجه سانتی‌گراد برای تعادل بین دما و صدای فن." },
  { id: "fan80", name: "Fan Threshold 80°C (کم‌صدا)", category: "fan", fw: "4.73 – 14.02", file: "payloads/Bins/fan-thresholds/ps4-fan-threshold80.bin", desc: "تنظیم آستانه دمای فن روی ۸۰ درجه سانتی‌گراد (نزدیک به حالت پیش‌فرض سونی)." },
  { id: "fan85", name: "Fan Threshold 85°C", category: "fan", fw: "4.73 – 14.02", file: "payloads/Bins/fan-thresholds/ps4-fan-threshold85.bin", desc: "تنظیم آستانه دمای فن روی ۸۵ درجه سانتی‌گراد." },

  // HEN Variants (for sending to an already jailbroken console / ElfLoader)
  { id: "gh14", name: "GoldHEN v2.4b18.14 (Latest)", category: "hen", fw: "5.05 – 14.02", file: "payloads/HEN/goldhen_v2.4b18.14.bin", desc: "جدیدترین نسخه GoldHEN 2.4b18.14 با پشتیبانی کامل تا فریمور 14.02." },
  { id: "gh13", name: "GoldHEN v2.4b18.13", category: "hen", fw: "5.05 – 14.02", file: "payloads/HEN/goldhen_v2.4b18.13.bin", desc: "نسخه پایدار GoldHEN 2.4b18.13." },
  { id: "gh12", name: "GoldHEN v2.4b18.12", category: "hen", fw: "5.05 – 13.52", file: "payloads/HEN/goldhen_v2.4b18.12.bin", desc: "نسخه GoldHEN 2.4b18.12." },
  { id: "nexhen", name: "nexHEN PS4 (ELF)", category: "hen", fw: "5.05 – 14.02", file: "payloads/HEN/nexHEN-ps4.elf", desc: "هوم‌برو انیبلر جایگزین nexHEN با فرمت ELF." },

  // Linux Loaders
  { id: "linux1gb", name: "PS4 Linux Loader (1GB VRAM)", category: "linux", fw: "5.05 – 12.02", file: "payloads/Linux/linux-1024mb.elf", desc: "بوت سیستم‌عامل لینوکس روی PS4 با تخصیص ۱ گیگابایت حافظه گرافیکی." },
  { id: "linux2gb", name: "PS4 Linux Loader (2GB VRAM)", category: "linux", fw: "5.05 – 12.02", file: "payloads/Linux/linux-2048mb.elf", desc: "بوت لینوکس با ۲ گیگابایت VRAM (مناسب برای بازی و شبیه‌سازها در لینوکس)." },
  { id: "linux3gb", name: "PS4 Linux Loader (3GB VRAM)", category: "linux", fw: "5.05 – 12.02", file: "payloads/Linux/linux-3072mb.elf", desc: "بوت لینوکس با ۳ گیگابایت VRAM." },
  { id: "linux4gb", name: "PS4 Linux Loader (4GB VRAM)", category: "linux", fw: "5.05 – 12.02", file: "payloads/Linux/linux-4096mb.elf", desc: "بوت لینوکس با حداکثر ۴ گیگابایت حافظه گرافیکی." }
];
