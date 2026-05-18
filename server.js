const http = require("http");
const url  = require("url");

const education = [
  { title: "Normal cycle length", body: "The average cycle length is usually 28–32 days, though anywhere from 21–35 days is healthy." },
  { title: "Phases of your cycle", body: "Menstrual, follicular, ovulation, luteal — each comes with its own moods and needs." },
  { title: "When to see a doctor", body: "Heavy bleeding lasting over 7 days or skipped periods are worth a gentle check-in." },
  { title: "Tracking ovulation", body: "Ovulation typically happens 12–16 days before your next period. Watch for clearer, stretchy discharge." },
  { title: "PMS vs PMDD", body: "PMS is common and mild. PMDD is more intense and affects daily life — a doctor can help you tell them apart." },
  { title: "Why moods shift", body: "Estrogen and progesterone rise and fall through your cycle, which can affect energy, focus, and emotion." },
  { title: "Iron & your period", body: "Heavier flows can lower iron levels. Leafy greens, lentils, and pumpkin seeds are gentle sources." },
  { title: "Hydration matters", body: "Drinking enough water reduces bloating and headaches that often show up before your period." },
  { title: "Sleep and your cycle", body: "Body temperature rises in the luteal phase, which can disrupt sleep. Keep your room cool and dim." },
  { title: "Birth control basics", body: "Hormonal methods can lighten or pause periods. Non-hormonal options exist too — talk to a provider." },
  { title: "Period myths debunked", body: "You can get pregnant on your period, and exercise is safe — gentle movement can actually help cramps." },
  { title: "Nutrition across your cycle", body: "Follicular phase benefits from light, fresh foods. Luteal phase calls for warming, magnesium-rich meals." },
  { title: "Exercise through the month", body: "High-energy workouts suit follicular and ovulatory phases. Gentler movement is ideal in luteal and menstrual phases." },
  { title: "Understanding cervical mucus", body: "Cervical fluid changes throughout the cycle: dry, creamy, egg-white at ovulation, then sticky before the next period." },
  { title: "Period products guide", body: "Pads, tampons, menstrual cups, period underwear — each has pros and cons. Choose what feels comfortable and safe." },
  { title: "Teen cycles: what to expect", body: "First periods can be irregular for 1–3 years. Cycles may range from 21–45 days as the hormonal system matures." },

  { title: "Islam: menstruation is natural", body: "The Quran describes menstruation as a natural state of women (2:222). It is not impure in essence — it is a biological process Allah created." },
  { title: "Islam: prayer & fasting rules", body: "During menstruation, women are excused from obligatory prayer and fasting. Missed fasts are made up later; missed prayers are forgiven by Allah's mercy." },
  { title: "Islam: ghusl after menses", body: "Once bleeding ends, a full ritual bath (ghusl) is required before resuming prayer. Wash the entire body, including the scalp, with the intention of purification." },
  { title: "Islam: what is still allowed", body: "A menstruating woman may make dua, do dhikr, give charity, listen to Quran, learn, and do all good deeds — only specific acts like salah, fasting, tawaf and touching the mushaf pause." },
  { title: "Islam: istihadha (irregular bleeding)", body: "Bleeding outside your normal cycle is istihadha, not haid. You make wudu for each prayer time and continue praying, fasting, and full worship." },
  { title: "Islam: the ease of the sharia", body: "Rulings on menstruation are designed with mercy. The Prophet ﷺ said Allah loves for His concessions (rukhas) to be accepted, just as He loves obedience." },
  { title: "Islam: minimum and maximum days", body: "Scholars differ, but a common view is that haid lasts between 3 and 10 days. Bleeding beyond your usual maximum is treated as istihadha." },
  { title: "Islam: signs your period has ended", body: "Purity (tuhr) is known by the white discharge (qassa bayda) or complete dryness on a cotton check. Then ghusl becomes obligatory before the next prayer." },
  { title: "Islam: how to perform ghusl", body: "Intend purification, wash hands, perform wudu, pour water over the head three times reaching the roots, then over the right side, then the left, ensuring no part stays dry." },
  { title: "Islam: spotting before the period", body: "Brown or yellow discharge before your usual start time is generally not counted as haid until the real flow begins — keep praying until then." },
  { title: "Islam: spotting after purity", body: "Once you have seen the sign of purity, later brown or yellow discharge within the cycle is not haid (hadith of Umm Atiyyah) — continue praying as normal." },
  { title: "Islam: reciting Quran on your period", body: "Most scholars allow reciting from memory and listening freely. Touching the mushaf is paused; using a phone app is allowed by many contemporary scholars." },
  { title: "Islam: entering the masjid", body: "The majority view is to avoid staying inside the prayer hall during menses, though passing through is permitted by many scholars when needed." },
  { title: "Islam: intimacy during menses", body: "Intercourse is paused during menstruation (Quran 2:222), but all other affection — hugging, sleeping close, eating together — remains fully permitted." },
  { title: "Islam: making up missed fasts", body: "Days of Ramadan missed because of haid are made up later in the year, before the next Ramadan. There is no make-up for missed prayers." },
  { title: "Islam: Hajj and Umrah on menses", body: "You may perform all rites of Hajj except tawaf around the Kaaba, which is delayed until purity. Aisha (RA) was taught this directly by the Prophet ﷺ." },
  { title: "Islam: postnatal bleeding (nifas)", body: "Bleeding after childbirth is nifas, with a maximum of 40 days for most scholars. The same rulings as haid apply: no salah or fasting until it ends, then ghusl." },
  { title: "Islam: dua during your period", body: "Your spiritual life does not pause — keep your morning and evening adhkar, istighfar, salawat on the Prophet ﷺ, and heartfelt dua. Allah is always near (Quran 2:186)." },
  { title: "Islam: caring for your body", body: "Islam encourages rest, gentleness, and balance. The Prophet ﷺ was tender with his wives during their cycles, even drinking from the same cup as Aisha (RA)." },
  { title: "Islam: hygiene and modesty", body: "Use clean products, change them regularly, and wash with water (istinja). Cleanliness is half of faith (Sahih Muslim)." },
  { title: "Islam: emotional wellbeing", body: "Mood changes during your cycle are not a lack of faith. Be gentle with yourself, seek Allah's nearness through dhikr, and rest without guilt." },
  { title: "Islam: talking to young girls", body: "Mothers and teachers are encouraged to prepare girls before their first period with knowledge of fiqh al-haid, hygiene, and the dignity Islam gives to women." },
];

const remedies = [
  { title: "How to relieve cramps?", body: "Place a warm water bottle on your abdomen, sip ginger tea, and try slow hip circles." },
  { title: "Soothe bloating", body: "Reduce salt, drink peppermint tea, and rest in a reclining position with knees raised." },
  { title: "Calm mood swings", body: "Magnesium-rich foods, a short walk in daylight, and journaling gently help reset." },
  { title: "Ease headaches", body: "Lie down in a dark room, sip water, and try a cool cloth on your forehead or the back of your neck." },
  { title: "Lower back relief", body: "Cat-cow stretches, child's pose, and a heating pad on the lower back can release tension." },
  { title: "Better sleep tonight", body: "Chamomile tea, dim lights an hour before bed, and a warm shower can soothe restless cycle nights." },
  { title: "Soft skin care", body: "Hormones can trigger breakouts. Keep cleansing gentle and add a fragrance-free moisturizer." },
  { title: "Boost energy gently", body: "Iron-rich snacks, daylight in the morning, and a 10-minute walk help more than caffeine." },
  { title: "Cravings without guilt", body: "Pair sweets with protein or healthy fat to steady energy. Dark chocolate is a kind friend." },
  { title: "Yoga poses for relief", body: "Try reclining bound angle, supine twist, and legs-up-the-wall for 5 minutes each." },
  { title: "Breathing for cramps", body: "Inhale 4 counts, hold 4, exhale 6. Repeat for 2 minutes to calm your nervous system." },

  { title: "Sunnah: black seed (habbat al-sawda)", body: "The Prophet ﷺ said black seed is a cure for every disease except death (Bukhari). A teaspoon with honey may ease cramps and inflammation." },
  { title: "Sunnah: honey for pain", body: "Honey is praised in the Quran (16:69) as a healing for people. A spoon in warm water can settle the stomach and lift low energy." },
  { title: "Sunnah: dates for strength", body: "Dates restore iron, sugars, and magnesium quickly — perfect when your flow leaves you tired. The Prophet ﷺ often ate them daily." },
  { title: "Sunnah: olive oil", body: "Mentioned as a blessed tree (Quran 24:35). A warm olive-oil massage on the lower abdomen can soothe cramps." },
  { title: "Dua for pain (ruqyah)", body: "Place your hand where it hurts and say 7 times: 'A'udhu bi-izzatillahi wa qudratihi min sharri ma ajidu wa uhadhir.' (Sahih Muslim)" },
  { title: "Dhikr for anxiety", body: "Repeat 'Hasbunallahu wa ni'mal wakeel' or 'La hawla wa la quwwata illa billah' — gentle anchors when emotions spike before your period." },
  { title: "Surah Al-Fatiha as ruqyah", body: "Recite Al-Fatiha over water or directly over the body — the Prophet ﷺ called it the greatest surah and a means of healing." },
  { title: "Salawat for calm", body: "Sending blessings on the Prophet ﷺ ('Allahumma salli ala Muhammad') is reported to bring tranquillity and remove worry." },
  { title: "Warm water & honey before bed", body: "A sunnah-inspired ritual: warm water with honey, light dhikr, and an early sleep — gentle care for your luteal phase." },
  { title: "Gentle walk after Fajr", body: "Even when excused from prayer, stepping outside after dawn lifts mood, balances hormones, and follows the Prophet's ﷺ love for early mornings." },
];

function searchItems(items, q) {
  if (!q) return items;
  const k = q.toLowerCase();
  return items.filter(i => (i.title + " " + i.body).toLowerCase().includes(k));
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  const { pathname, query } = url.parse(req.url, true);
  
  if (pathname === "/api/search" && req.method === "GET") {
    const q = (query.q || "").toString().trim();
    const payload = {
      query: q,
      education: searchItems(education, q),
      remedies:  searchItems(remedies, q),
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(payload));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

const PORT = 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server broadcast active on port ${PORT}`);
});