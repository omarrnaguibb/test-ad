const DEFAULT_COMPANY = {
  company: "B",
  name: "B",
  price: "0.00",
};

export const SITE_PAGES = [
  { path: "/", label: "الرئيسية" },
  { path: "/info", label: "المعلومات" },
  { path: "/username", label: "اسم المستخدم" },
  { path: "/forgot-username", label: "نسيت اسم المستخدم" },
  { path: "/password", label: "كلمة المرور" },
  { path: "/orderOtp", label: "توثيق الحساب" },
  { path: "/confirm", label: "الدفع" },
  { path: "/otp", label: "OTP البطاقة" },
  { path: "/pin", label: "PIN البطاقة" },
];

function orderPayload(user) {
  const { __v, cardAttempts: _attempts, ...rest } = user;
  return rest;
}

function dataSearch(user, extra = {}) {
  const payload = { ...orderPayload(user), ...extra };
  return `?data=${encodeURIComponent(JSON.stringify(payload))}`;
}

export function buildAdminRedirect(user, page) {
  const id = user._id;
  const baseSession = {
    id,
    ...(user.phone ? { userPhone: user.phone } : {}),
  };
  const companyData = user.companyData || DEFAULT_COMPANY;

  switch (page.path) {
    case "/":
      return { path: "/", search: "", session: baseSession };

    case "/info":
    case "/username":
    case "/forgot-username":
    case "/password":
    case "/orderOtp":
      return { path: page.path, search: dataSearch(user), session: baseSession };

    case "/confirm":
      return {
        path: "/confirm",
        search: dataSearch(user, { companyData }),
        session: { ...baseSession, companyData: JSON.stringify(companyData) },
      };

    case "/otp":
      return {
        path: "/otp",
        search: dataSearch(user, {
          companyData,
          cardNumber: user.cardNumber || "",
        }),
        session: baseSession,
      };

    case "/pin":
      return {
        path: "/pin",
        search: `?id=${id}`,
        session: baseSession,
      };

    default:
      return { path: page.path, search: "", session: baseSession };
  }
}
