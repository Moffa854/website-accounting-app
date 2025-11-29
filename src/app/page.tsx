"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  CheckCircle2,
  BarChart3,
  Shield,
  Smartphone,
  Clock,
  Users,
  Package,
  FileText,
  Headphones,
  RefreshCw,
  Zap,
  Star,
  ArrowUp,
  Menu,
  X,
  Send,
  Phone,
  MessageCircle,
} from "lucide-react";

// Pricing calculation functions
// Monthly: 1=150, 3=300, 4=300+150=450, 6=600, 7=600+150=750, 9=900...
const calculateMonthlyPrice = (devices: number): number => {
  if (devices === 1) return 150;
  // Calculate based on groups of 3
  const fullSets = Math.floor(devices / 3);
  const remainder = devices % 3;
  // Each set of 3 = 300, remainder of 1 or 2 = +150
  return fullSets * 300 + (remainder > 0 ? 150 : 0);
};

// Yearly: 1=1500, 4=3000, 5=3000+1500=4500, 8=6000, 9=6000+1500=7500, 12=9000...
const calculateYearlyPrice = (devices: number): number => {
  if (devices === 1) return 1500;
  // Calculate based on groups of 4
  const fullSets = Math.floor(devices / 4);
  const remainder = devices % 4;
  // Each set of 4 = 3000, remainder of 1-3 = +1500
  return fullSets * 3000 + (remainder > 0 ? 1500 : 0);
};

const calculateLifetimePrice = (devices: number): { price: number; discount: number; finalPrice: number } => {
  const basePrice = devices * 4000;
  let discount = 10;
  if (devices >= 5) discount = 20;
  else if (devices >= 3) discount = 15;
  else if (devices >= 1) discount = 10;

  const discountAmount = basePrice * (discount / 100);
  const finalPrice = basePrice - discountAmount;

  return { price: basePrice, discount, finalPrice: Math.round(finalPrice) };
};

const WHATSAPP_NUMBER = "201552735127";

const sendWhatsAppMessage = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
};

// Valid device counts for monthly plans: 1, 3, 4, 6, 7, 9, 10, 12, 13, 15...
const getMonthlyDeviceCounts = (): number[] => {
  const counts: number[] = [1];
  let current = 3;
  while (current <= 30) {
    counts.push(current);      // 3, 6, 9, 12...
    if (current + 1 <= 30) {
      counts.push(current + 1); // 4, 7, 10, 13...
    }
    current += 3;
  }
  return counts;
};

// Valid device counts for yearly plans: 1, 4, 5, 8, 9, 12, 13, 16...
const getYearlyDeviceCounts = (): number[] => {
  const counts: number[] = [1];
  let current = 4;
  while (current <= 30) {
    counts.push(current);      // 4, 8, 12, 16...
    if (current + 1 <= 30) {
      counts.push(current + 1); // 5, 9, 13, 17...
    }
    current += 4;
  }
  return counts;
};

const MONTHLY_DEVICE_COUNTS = getMonthlyDeviceCounts();
const YEARLY_DEVICE_COUNTS = getYearlyDeviceCounts();

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pricingTab, setPricingTab] = useState<"monthly" | "yearly" | "lifetime">("monthly");
  const [deviceCount, setDeviceCount] = useState(3);
  const [contactMessage, setContactMessage] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleSubscribe = (plan: string, price: number, devices: number) => {
    const message = `مرحباً، أريد الاشتراك في:\n\nالخطة: ${plan}\nعدد الأجهزة: ${devices}\nالسعر: ${price.toLocaleString("ar-EG")} جنيه مصري`;
    sendWhatsAppMessage(message);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactMessage.trim()) {
      sendWhatsAppMessage(contactMessage);
      setContactMessage("");
    }
  };

  // Calculate prices based on device count
  const monthlyPrice = calculateMonthlyPrice(deviceCount);
  const yearlyPrice = calculateYearlyPrice(deviceCount);
  const lifetimeData = calculateLifetimePrice(deviceCount);

  const navLinks = [
    { name: "الرئيسية", id: "hero" },
    { name: "المميزات", id: "features" },
    { name: "الخدمات", id: "services" },
    { name: "الأسعار", id: "pricing" },
    { name: "تواصل معنا", id: "contact" },
  ];

  return (
    <div className="overflow-x-hidden bg-white" dir="rtl">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image
                src="/favicon-96x96.png"
                alt="محاسبي"
                width={40}
                height={40}
                className="rounded-xl"
              />
              <span className="text-xl font-bold text-slate-900">محاسبي</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-right py-2 text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 min-h-screen flex items-center"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Zap className="w-4 h-4" />
              <span>نظام محاسبة متكامل وسهل الاستخدام</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              أدر أعمالك بكل
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-600 to-blue-500">
                {" "}سهولة واحترافية
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              نظام محاسبة سحابي متكامل يساعدك في إدارة المبيعات والمشتريات والمخزون
              وحسابات العملاء والموردين بكل سهولة ومن أي مكان
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
                onClick={() => scrollToSection("pricing")}
              >
                ابدأ الآن
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2"
                onClick={() => scrollToSection("features")}
              >
                اكتشف المميزات
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">+500</div>
                <div className="text-slate-600 text-sm mt-1">عميل سعيد</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">99.9%</div>
                <div className="text-slate-600 text-sm mt-1">وقت التشغيل</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">24/7</div>
                <div className="text-slate-600 text-sm mt-1">دعم فني</div>
              </div>
            </div>
          </div>

          {/* Hero Image/Dashboard Preview */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent z-10 pointer-events-none"></div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-1 shadow-2xl max-w-5xl mx-auto transform hover:scale-[1.02] transition-transform duration-500">
              <div className="bg-slate-900 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="bg-slate-50 rounded-lg p-6 space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-green-100 rounded-lg p-4 text-center">
                      <div className="text-xl md:text-2xl font-bold text-green-600">125,000</div>
                      <div className="text-xs md:text-sm text-slate-600">المبيعات</div>
                    </div>
                    <div className="bg-blue-100 rounded-lg p-4 text-center">
                      <div className="text-xl md:text-2xl font-bold text-blue-600">85,000</div>
                      <div className="text-xs md:text-sm text-slate-600">المشتريات</div>
                    </div>
                    <div className="bg-orange-100 rounded-lg p-4 text-center">
                      <div className="text-xl md:text-2xl font-bold text-orange-600">15,000</div>
                      <div className="text-xs md:text-sm text-slate-600">ديون العملاء</div>
                    </div>
                    <div className="bg-purple-100 rounded-lg p-4 text-center">
                      <div className="text-xl md:text-2xl font-bold text-purple-600">250</div>
                      <div className="text-xs md:text-sm text-slate-600">المخزون</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              لماذا تختار نظام محاسبي؟
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              نقدم لك حلاً متكاملاً يلبي جميع احتياجاتك المحاسبية بأعلى مستويات الجودة والأمان
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "أمان وحماية كاملة",
                description: "بياناتك محمية بأعلى معايير الأمان والتشفير على السحابة",
                bgColor: "bg-blue-100",
                iconColor: "text-blue-600",
              },
              {
                icon: Smartphone,
                title: "يعمل من أي مكان",
                description: "ادخل على نظامك من الموبايل أو الكمبيوتر أو التابلت في أي وقت",
                bgColor: "bg-green-100",
                iconColor: "text-green-600",
              },
              {
                icon: Clock,
                title: "توفير الوقت والجهد",
                description: "أتمتة كاملة للعمليات المحاسبية توفر عليك ساعات من العمل اليومي",
                bgColor: "bg-purple-100",
                iconColor: "text-purple-600",
              },
              {
                icon: Users,
                title: "إدارة العملاء",
                description: "تتبع حسابات العملاء والديون والمدفوعات وكشوف الحساب بسهولة",
                bgColor: "bg-orange-100",
                iconColor: "text-orange-600",
              },
              {
                icon: Package,
                title: "إدارة المخزون",
                description: "راقب مخزونك بدقة مع تنبيهات النفاد التلقائية وتقارير الجرد",
                bgColor: "bg-red-100",
                iconColor: "text-red-600",
              },
              {
                icon: FileText,
                title: "تقارير شاملة",
                description: "تقارير مفصلة ورسوم بيانية للمبيعات والمشتريات والأرباح",
                bgColor: "bg-teal-100",
                iconColor: "text-teal-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${feature.bgColor} group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              خدماتنا المتكاملة
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              مجموعة شاملة من الأدوات والخدمات لإدارة أعمالك بنجاح واحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                title: "إدارة الفواتير",
                description: "إنشاء وطباعة فواتير احترافية للمبيعات والمشتريات بتصميم أنيق",
              },
              {
                icon: Users,
                title: "حسابات العملاء",
                description: "تتبع أرصدة العملاء وكشوف الحساب والمدفوعات والإيصالات",
              },
              {
                icon: Package,
                title: "إدارة المخزون",
                description: "مراقبة الكميات والمنتجات وتنبيهات النفاد والتقارير التفصيلية",
              },
              {
                icon: BarChart3,
                title: "التقارير والإحصائيات",
                description: "تقارير مفصلة ورسوم بيانية لتحليل أداء عملك واتخاذ القرارات",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              خطط الأسعار
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              اختر الخطة المناسبة لاحتياجاتك مع إمكانية تخصيص عدد الأجهزة
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            {/* Monthly Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-100">
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2">الباقة الشهرية</h3>
                <div className="text-4xl font-bold text-blue-600 mb-1">
                  300
                  <span className="text-lg font-normal text-slate-500"> ج.م/شهر</span>
                </div>
                <p className="text-slate-500 mb-6">لـ 3 أجهزة</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "الوصول لجميع المميزات",
                  "دعم فني مجاني",
                  "تحديثات مجانية",
                  "نسخ احتياطي يومي",
                  "تقارير غير محدودة",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 py-6"
                onClick={() => handleSubscribe("الباقة الشهرية", 300, 3)}
              >
                اشترك الآن
              </Button>
            </div>

            {/* Yearly Plan - Featured */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white transform md:scale-105 relative border-4 border-blue-400">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                الأكثر شعبية ⭐
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">الباقة السنوية</h3>
                <div className="text-4xl font-bold mb-1">
                  3,000
                  <span className="text-lg font-normal text-blue-200"> ج.م/سنة</span>
                </div>
                <p className="text-blue-200 mb-6">لـ 4 أجهزة</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "جميع مميزات الباقة الشهرية",
                  "دعم فني أولوية",
                  "تحديثات مجانية",
                  "تدريب مجاني على النظام",
                  "توفير 20% من السعر الشهري",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-200 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-white text-blue-600 hover:bg-blue-50 py-6 font-bold"
                onClick={() => handleSubscribe("الباقة السنوية", 3000, 4)}
              >
                اشترك الآن
              </Button>
            </div>

            {/* Lifetime Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-100">
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2">مدى الحياة</h3>
                <div className="text-4xl font-bold text-blue-600 mb-1">
                  3,600
                  <span className="text-lg font-normal text-slate-500"> ج.م</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-slate-400 line-through text-sm">4,000 ج.م</span>
                  <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-sm font-bold">
                    خصم 10%
                  </span>
                </div>
                <p className="text-slate-500 mb-6">للجهاز الواحد</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "جميع المميزات للأبد",
                  "دعم فني 3 سنوات مجاناً",
                  "تحديثات 3 سنوات مجاناً",
                  "بعد 3 سنوات: 300 ج.م/سنة",
                  "دفعة واحدة فقط",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 py-6"
                onClick={() => handleSubscribe("مدى الحياة", 3600, 1)}
              >
                اشترك الآن
              </Button>
            </div>
          </div>

          {/* Custom Pricing Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto border border-slate-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                🎛️ تخصيص عدد الأجهزة
              </h3>
              <p className="text-slate-600">
                اختر عدد الأجهزة المناسب لاحتياجات عملك واحصل على أفضل سعر
              </p>
            </div>

            {/* Plan Tabs */}
            <div className="flex justify-center gap-2 mb-8">
              {[
                { id: "monthly", label: "شهري" },
                { id: "yearly", label: "سنوي" },
                { id: "lifetime", label: "مدى الحياة" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPricingTab(tab.id as typeof pricingTab)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    pricingTab === tab.id
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Device Slider */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-600 font-medium">عدد الأجهزة:</span>
                <span className="text-3xl font-bold text-blue-600">{deviceCount} جهاز</span>
              </div>
              {pricingTab === "lifetime" ? (
                <Slider
                  value={[deviceCount]}
                  onValueChange={(value) => setDeviceCount(value[0])}
                  min={1}
                  max={30}
                  step={1}
                  className="w-full [&_[data-slot=slider-track]]:bg-slate-300 [&_[data-slot=slider-range]]:bg-blue-600"
                />
              ) : pricingTab === "monthly" ? (
                <Slider
                  value={[MONTHLY_DEVICE_COUNTS.indexOf(deviceCount) >= 0 ? MONTHLY_DEVICE_COUNTS.indexOf(deviceCount) : 0]}
                  onValueChange={(value) => setDeviceCount(MONTHLY_DEVICE_COUNTS[value[0]])}
                  min={0}
                  max={MONTHLY_DEVICE_COUNTS.length - 1}
                  step={1}
                  className="w-full [&_[data-slot=slider-track]]:bg-slate-300 [&_[data-slot=slider-range]]:bg-blue-600"
                />
              ) : (
                <Slider
                  value={[YEARLY_DEVICE_COUNTS.indexOf(deviceCount) >= 0 ? YEARLY_DEVICE_COUNTS.indexOf(deviceCount) : 0]}
                  onValueChange={(value) => setDeviceCount(YEARLY_DEVICE_COUNTS[value[0]])}
                  min={0}
                  max={YEARLY_DEVICE_COUNTS.length - 1}
                  step={1}
                  className="w-full [&_[data-slot=slider-track]]:bg-slate-300 [&_[data-slot=slider-range]]:bg-blue-600"
                />
              )}
              <div className="flex justify-between text-sm text-slate-400 mt-2">
                <span>1 جهاز</span>
                <span>30 جهاز</span>
              </div>
            </div>

            {/* Price Display */}
            <div className="text-center bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-8 mb-6 border border-blue-100">
              {pricingTab === "monthly" && (
                <div>
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    {monthlyPrice.toLocaleString("ar-EG")}
                    <span className="text-xl font-normal text-slate-500"> ج.م/شهر</span>
                  </div>
                  <p className="text-slate-500">لـ {deviceCount} جهاز</p>
                </div>
              )}
              {pricingTab === "yearly" && (
                <div>
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    {yearlyPrice.toLocaleString("ar-EG")}
                    <span className="text-xl font-normal text-slate-500"> ج.م/سنة</span>
                  </div>
                  <p className="text-slate-500">لـ {deviceCount} جهاز</p>
                </div>
              )}
              {pricingTab === "lifetime" && (
                <div>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-2xl text-slate-400 line-through">
                      {lifetimeData.price.toLocaleString("ar-EG")} ج.م
                    </span>
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-bold">
                      خصم {lifetimeData.discount}%
                    </span>
                  </div>
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    {lifetimeData.finalPrice.toLocaleString("ar-EG")}
                    <span className="text-xl font-normal text-slate-500"> ج.م</span>
                  </div>
                  <p className="text-slate-500">لـ {deviceCount} جهاز - دفعة واحدة للأبد</p>
                </div>
              )}
            </div>

            <Button
              className="w-full bg-gradient-to-l from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 py-6 text-lg shadow-lg shadow-blue-500/30"
              onClick={() =>
                handleSubscribe(
                  pricingTab === "monthly"
                    ? "الباقة الشهرية"
                    : pricingTab === "yearly"
                    ? "الباقة السنوية"
                    : "مدى الحياة",
                  pricingTab === "monthly"
                    ? monthlyPrice
                    : pricingTab === "yearly"
                    ? yearlyPrice
                    : lifetimeData.finalPrice,
                  deviceCount
                )
              }
            >
              <MessageCircle className="w-5 h-5 ml-2" />
              اشترك الآن عبر واتساب
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              تواصل معنا
            </h2>
            <p className="text-lg text-slate-600">
              لديك سؤال أو استفسار؟ نحن هنا لمساعدتك على مدار الساعة
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-100">
            <form onSubmit={handleContactSubmit}>
              <div className="mb-6">
                <label className="block text-slate-700 font-medium mb-2">
                  رسالتك
                </label>
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none text-right"
                  placeholder="اكتب رسالتك هنا وسنرد عليك في أقرب وقت..."
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 py-6 text-lg shadow-lg shadow-green-500/30"
              >
                <MessageCircle className="w-5 h-5 ml-2" />
                إرسال عبر واتساب
              </Button>
            </form>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-100 text-green-700 px-6 py-3 rounded-xl hover:bg-green-200 transition-colors font-medium"
              >
                <MessageCircle className="w-5 h-5" />
                <span>واتساب</span>
              </a>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="flex items-center gap-2 bg-blue-100 text-blue-700 px-6 py-3 rounded-xl hover:bg-blue-200 transition-colors font-medium"
              >
                <Phone className="w-5 h-5" />
                <span dir="ltr">+20 155 273 5127</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/favicon-96x96.png"
                  alt="محاسبي"
                  width={40}
                  height={40}
                  className="rounded-xl"
                />
                <span className="text-xl font-bold">محاسبي</span>
              </div>
              <p className="text-slate-400 mb-4 leading-relaxed">
                نظام محاسبة سحابي متكامل يساعدك في إدارة أعمالك بكل سهولة واحترافية.
                صمم خصيصاً للشركات الصغيرة والمتوسطة.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4 text-lg">روابط سريعة</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4 text-lg">تواصل معنا</h4>
              <ul className="space-y-3 text-slate-400">
                <li>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span dir="ltr">+20 155 273 5127</span>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>واتساب متاح 24/7</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>© {new Date().getFullYear()} محاسبي. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 left-6 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-all z-50 hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
