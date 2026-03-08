import Constants from "expo-constants";

const API_KEY =
  Constants.expoConfig?.extra?.openAiApiKey ??
  process.env.EXPO_PUBLIC_OPENAI_API_KEY ??
  "";

export type CheckResult = "safe" | "suspicious" | "danger";

export async function checkLinkOrText(
  content: string
): Promise<{ status: CheckResult; conclusion?: string }> {
  if (!API_KEY) {
    return { status: "suspicious", conclusion: "API kalit sozlanmagan" };
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `Siz kontent xavfsizligi ekspertisiz. Berilgan link yoki matnni tekshiring.
Link bo'lsa: domen nomi (youtube.com, google.com = xavfsiz; noma'lum, kid.com kabi = xavfli bo'lishi mumkin).
Matn bo'lsa: mazmunini bolalar uchun baholang.

MUHIM: Javobingizni quyidagi formatda bering - boshqa format qo'llamang!
Birinchi qator: faqat bitta so'z - safe YOKI suspicious YOKI danger (inglizcha)
Ikkinchi qatordan boshlab: o'z xulosangiz o'zbek tilida (2-4 jumla)

Misol:
safe
Bu sayt siz uchun xavfsiz. YouTube - taniqli platforma, bolalar rejimi mavjud.

danger
Bu sayt xavfli bo'lishi mumkin. kid.com - noma'lum domen, firibgarlik yoki nojo'ya kontent bo'lishi ehtimoli bor.`,
          },
          {
            role: "user",
            content: `Ushbu link yoki matnni tekshiring va xavfsizlik bo'yicha xulosangizni bering:\n\n${content}`,
          },
        ],
        max_tokens: 250,
        temperature: 0.4,
      }),
    });

    if (!res.ok) {
      return { status: "suspicious", conclusion: "Tekshiruv xatosi" };
    }

    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const raw = (data.choices?.[0]?.message?.content ?? "").trim().toLowerCase();

    let status: CheckResult = "suspicious";
    if (raw.includes("safe") || raw.includes("xavfsiz")) status = "safe";
    else if (raw.includes("danger") || raw.includes("xavfli")) status = "danger";
    else if (raw.includes("suspicious") || raw.includes("shubhali")) status = "suspicious";

    const lines = (data.choices?.[0]?.message?.content ?? "").trim().split("\n").map((s) => s.trim()).filter(Boolean);
    const conclusion = lines.length > 1 ? lines.slice(1).join(" ").trim() : lines[0] || "";

    return { status, conclusion: conclusion || undefined };
  } catch (e) {
    return { status: "suspicious", conclusion: "Internet xatosi" };
  }
}
