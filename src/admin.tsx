import React, { useEffect, useState } from "react";
import { db } from "./db";
export function Admin() {
  const [admin, set] = useState(false),
    [msg, note] = useState(""),
    [guests, G] = useState<any[]>([]),
    [wishes, W] = useState<any[]>([]);
  async function load() {
    if (!db) return;
    const { data } = await db.auth.getUser();
    const ok = data.user?.app_metadata?.wedding_admin === true;
    set(ok);
    if (!ok) {
      if (data.user) note("प्रशासकीय प्रवेश उपलब्ध नाही.");
      return;
    }
    const [a, b] = await Promise.all([
      db.from("rsvps").select("*"),
      db.from("wishes").select("*"),
    ]);
    G(a.data || []);
    W(b.data || []);
    if (a.error || b.error) note("नोंदी वाचता आल्या नाहीत.");
  }
  useEffect(() => {
    load();
  }, []);
  return (
    <section className="paper admin">
      <h1>आमंत्रण व्यवस्थापन</h1>
      {admin ? (
        <>
          <button
            onClick={async () => {
              await db?.auth.signOut();
              G([]);
              W([]);
              set(false);
            }}
          >
            बाहेर पडा
          </button>
          <h2>उपस्थिती</h2>
          <table>
            <tbody>
              {guests.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.phone}</td>
                  <td>{r.attendance === "yes" ? "उपस्थित" : "अनुपस्थित"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>शुभेच्छा</h2>
          {wishes.map((r) => (
            <article key={r.id}>
              <p>
                {r.name} · {r.message}
              </p>
              <button
                onClick={async () => {
                  const result = await db
                    ?.from("wishes")
                    .update({ approved: !r.approved })
                    .eq("id", r.id);
                  if (result?.error) note("बदल जतन झाला नाही.");
                  else await load();
                }}
              >
                {r.approved ? "सार्वजनिक प्रदर्शन थांबवा" : "मान्यता द्या"}
              </button>
            </article>
          ))}
        </>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!db) {
              note("Supabase जोडणी आवश्यक आहे.");
              return;
            }
            const f = new FormData(e.currentTarget);
            const { error } = await db.auth.signInWithPassword({
              email: String(f.get("email")),
              password: String(f.get("password")),
            });
            if (error) note("प्रवेश मिळाला नाही.");
            else await load();
          }}
        >
          <input
            type="email"
            required
            name="email"
            placeholder="ईमेल"
            aria-label="ईमेल"
          />
          <input
            type="password"
            required
            name="password"
            placeholder="पासवर्ड"
            aria-label="पासवर्ड"
          />
          <button>प्रवेश करा</button>
        </form>
      )}
      <output>{msg}</output>
    </section>
  );
}
