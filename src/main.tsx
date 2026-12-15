import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Orbit,
  House,
  BookHeart,
  CalendarDays,
  Hourglass,
  Ticket,
  Plus,
  ChevronDown,
  ChevronRight,
  Users,
  Trash2,
  X,
  Check,
  Wallet,
  Target,
  Heart,
  ArrowRight,
  Smile,
  Camera,
  NotebookPen,
  Lock,
} from "lucide-react";
import "@fontsource-variable/outfit";
import "@fontsource/noto-sans-thai/thai-400.css";
import "@fontsource/noto-sans-thai/thai-600.css";
import "./style.css";
import { Lake } from "./Lake";

const tabs = [
  "หน้าหลัก",
  "บันทึกของเรา",
  "แพลนเนอร์",
  "ไทม์แคปซูล",
  "คูปอง",
  "ค่าใช้จ่าย",
  "เป้าหมาย",
];
const icons = [
  House,
  BookHeart,
  CalendarDays,
  Hourglass,
  Ticket,
  Wallet,
  Target,
];
const types = [
  "คู่รัก",
  "สามีภรรยา",
  "ครอบครัว",
  "เพื่อน",
  "กลุ่มเพื่อน",
  "ที่ทำงาน",
  "ท่องเที่ยว",
  "ส่วนตัว",
  "อื่น ๆ",
];
const emoji = ["💜", "💍", "🏡", "🤝", "🌻", "💼", "✈️", "🌱", "🪐"];
const moods = ["😢", "😔", "😐", "😊", "🥰"];
function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function date(d: string) {
  return new Date(d + "T00:00").toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
type Entry = {
  id: string;
  k: number;
  title: string;
  body: string;
  d: string;
  by: string;
  done?: boolean;
  pic?: string;
  replies?: Record<string, string>;
  amount?: number;
};
type Space = {
  name: string;
  type: number;
  people: string[];
  items: Entry[];
  mood: Record<string, string>;
};
function space(name: string, type: number, people: string[]): Space {
  return { name, type, people, items: [], mood: {} };
}
const demo = space("Bank & Mint", 0, ["Bank", "Mint"]);
demo.items = [
  "ดินเนอร์ร้านโปรด",
  "ไปเที่ยวเขาใหญ่",
  "วันหยุดที่ได้อยู่ด้วยกัน",
  "ถึงเราในปีหน้า",
  "กาแฟแก้วโปรด 1 แก้ว",
  "ไปดูแสงเหนือด้วยกัน",
].map((title, i) => ({
  id: String(i),
  title,
  k: [2, 2, 1, 3, 4, 6][i],
  d: day([1, 6, -1, 365, 0, 0][i]),
  body: [
    "19:00 · เจอกันที่ร้าน",
    "เตรียมกล้องไปด้วยนะ",
    "เช้านี้ตื่นสาย ทำแพนเค้ก แล้วนั่งคุยกันจนเที่ยง 💛",
    "หวังว่าเราจะยังมีเวลาให้กันเสมอนะ",
    "",
    "",
  ][i],
  by: i % 2 ? "Bank" : "Mint",
}));
const key = "ourbit-v1";
function App() {
  const [spaces, setSpaces] = useState<Space[]>(
    () =>
      JSON.parse(localStorage.getItem(key) || "null") ?? [
        demo,
        space("บ้านของเรา", 2, ["Bank", "แม่", "พ่อ"]),
        space("Weekend Club", 4, ["Bank", "Mint", "Jane"]),
      ],
  );
  const [idx, index] = useState(0),
    [tab, go] = useState(0),
    [modal, show] = useState(""),
    [person, switchTo] = useState(0),
    [kind, setKind] = useState(1),
    [selected, pick] = useState(""),
    [parallel, pair] = useState(false),
    [today, tick] = useState(day()),
    [error, warn] = useState("");
  useEffect(() => {
    const timer = setInterval(() => tick(day()), 30000);
    return () => clearInterval(timer);
  }, []);
  const s = spaces[idx],
    me = s.people[person],
    e = s.items.find((i) => i.id === selected);
  function update(list: Space[]) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      setSpaces(list);
      warn("");
      return true;
    } catch {
      warn("พื้นที่เก็บข้อมูลเต็ม ลองลดขนาดรูปหรือลบรายการเก่า");
      return false;
    }
  }
  function save(p: Partial<Space>) {
    return update(spaces.map((v, j) => (idx === j ? { ...v, ...p } : v)));
  }
  function edit(item: Entry) {
    if (save({ items: s.items.map((i) => (i.id === item.id ? item : i)) }))
      show("");
  }
  function open(i: Entry) {
    pick(i.id);
    show("detail");
  }
  function change(j: number) {
    index(j);
    switchTo(0);
    go(0);
    show("");
  }
  function add(k: number) {
    setKind(k);
    pair(false);
    show("add");
  }
  const items = (k: number) =>
    s.items
      .filter((i) => i.k === k)
      .sort((a, b) =>
        [2, 3].includes(k) ? a.d.localeCompare(b.d) : b.d.localeCompare(a.d),
      );
  const upcoming = items(2).filter((i) => !i.done && i.d >= today);
  const locked = (i: Entry) => i.k === 3 && i.d > today;
  const moodKey = JSON.stringify([today, me]);
  function row(i: Entry) {
    const Icon = icons[i.k],
      d = new Date(i.d + "T00:00");
    return (
      <button className="row" key={i.id} onClick={() => open(i)}>
        {i.k === 2 ? (
          <span className="calendar">
            {d.getDate()}
            <small>{d.toLocaleDateString("th", { month: "short" })}</small>
          </span>
        ) : i.pic && !locked(i) ? (
          <img src={i.pic} alt="" />
        ) : (
          <span className="tile">
            <Icon />
          </span>
        )}
        <span className="flex-1 min-w-0">
          <strong
            className={
              "block truncate " + (i.done ? "line-through opacity-50" : "")
            }
          >
            {i.title}
          </strong>
          <small className="block truncate">
            {locked(i)
              ? "เปิด " + date(i.d)
              : i.k === 2
                ? i.body || date(i.d)
                : i.by + " · " + date(i.d) + (i.replies ? " · บันทึกคู่" : "")}
          </small>
        </span>
        {i.amount && <b>฿{i.amount.toLocaleString()}</b>}
        {i.done ? <Check /> : locked(i) ? <Lock /> : <ChevronRight />}
      </button>
    );
  }
  function nav(k: number) {
    const Icon = icons[k];
    return (
      <button
        key={k}
        className={tab === k ? "active" : ""}
        onClick={() => {
          go(k);
          show("");
        }}
      >
        <Icon />
        {tabs[k]}
      </button>
    );
  }
  const title =
    modal === "spaces"
      ? "พื้นที่ของฉัน"
      : modal === "new"
        ? "สร้างพื้นที่ใหม่"
        : modal === "members"
          ? "สลับสมาชิกในเครื่อง"
          : modal === "choose"
            ? "เพิ่มรายการ"
            : modal === "delete"
              ? "ลบรายการนี้หรือไม่"
              : modal === "add"
                ? "เพิ่ม · " + tabs[kind]
                : e?.title;
  return (
    <div className="layout">
      <aside>
        <h1>
          <Orbit size={36} />
          Ourbit
        </h1>
        <button className="switch" onClick={() => show("spaces")}>
          {emoji[s.type]} <span className="truncate flex-1">{s.name}</span>
          <ChevronDown />
        </button>
        <nav>{tabs.map((_, i) => nav(i))}</nav>
        <button className="profile" onClick={() => show("members")}>
          <span className="avatar">{me[0]}</span>
          <span className="truncate">{me}</span>
          <ChevronDown />
        </button>
        <small className="note">โหมดทดลอง · ข้อมูลอยู่ในเครื่องนี้</small>
      </aside>
      <main>
        <header>
          <div>
            <small>
              {new Date(today + "T00:00").toLocaleDateString("th", {
                dateStyle: "full",
              })}
            </small>
            <h2>{tab ? tabs[tab] : "สวัสดี " + me + " 👋"}</h2>
          </div>
          <button
            className="primary"
            onClick={() => (tab ? add(tab) : show("choose"))}
          >
            <Plus />
            เพิ่มรายการ
          </button>
        </header>
        {!tab ? (
          <>
            <section className="hero">
              <Lake />
              <div className="relative">
                <span className="badge">
                  <Heart size={15} fill="currentColor" />
                  {types[s.type]}
                </span>
                <h3>{s.name}</h3>
                <button
                  className="flex items-center gap-2"
                  onClick={() => show("members")}
                >
                  <span className="flex">
                    {s.people.slice(0, 4).map((p) => (
                      <span className="avatar" key={p}>
                        {p[0]}
                      </span>
                    ))}
                  </span>
                  {s.people.length} สมาชิก <ChevronRight />
                </button>
              </div>
            </section>
            <div className="grid lg:grid-cols-2 gap-5">
              <section>
                <h4>
                  <Smile />
                  วันนี้รู้สึกยังไง?
                </h4>
                <div className="moods">
                  {moods.map((m) => (
                    <button
                      key={m}
                      className={s.mood[moodKey] === m ? "active" : ""}
                      onClick={() =>
                        save({ mood: { ...s.mood, [moodKey]: m } })
                      }
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <small>
                  {s.people
                    .filter((p) => s.mood[JSON.stringify([today, p])])
                    .map((p) => p + " " + s.mood[JSON.stringify([today, p])])
                    .join(" · ") || "แตะอีโมจิเพื่อแชร์ความรู้สึกในพื้นที่นี้"}
                </small>
              </section>
              <section>
                <h4>
                  <CalendarDays />
                  เร็ว ๆ นี้
                  <button onClick={() => go(2)}>
                    ดูทั้งหมด <ArrowRight />
                  </button>
                </h4>
                {upcoming.length ? (
                  upcoming.slice(0, 2).map(row)
                ) : (
                  <button onClick={() => add(2)}>+ นัดหมายใหม่</button>
                )}
              </section>
            </div>
            <h4 className="mt-7 mb-4">สร้างช่วงเวลาด้วยกัน</h4>
            <div className="quick">
              {[NotebookPen, Camera, Hourglass, Ticket].map((I, j) => (
                <button key={j} onClick={() => add([1, 1, 3, 4][j])}>
                  <span className="tile">
                    <I />
                  </span>
                  {["เขียนบันทึก", "เพิ่มรูปภาพ", "ฝากแคปซูล", "สร้างคูปอง"][j]}
                </button>
              ))}
            </div>
            <section className="mt-6">
              <h4>
                <BookHeart />
                บันทึกล่าสุด
                <button onClick={() => go(1)}>
                  ดูทั้งหมด <ArrowRight />
                </button>
              </h4>
              {items(1).slice(0, 3).map(row)}
              {!items(1).length && (
                <button onClick={() => add(1)}>+ เขียนบันทึกแรก</button>
              )}
            </section>
          </>
        ) : (
          <section>
            <h4>
              {tabs[tab]} · {items(tab).length}
            </h4>
            {tab === 5 && (
              <p>
                รวม ฿
                {items(5)
                  .reduce((a, i) => a + (i.amount || 0), 0)
                  .toLocaleString()}{" "}
                · เฉลี่ยคนละ ฿
                {(
                  items(5).reduce((a, i) => a + (i.amount || 0), 0) /
                  s.people.length
                ).toFixed(2)}
              </p>
            )}
            {items(tab).map(row)}
            {!items(tab).length && (
              <button className="py-8 w-full" onClick={() => add(tab)}>
                + เพิ่มรายการแรก
              </button>
            )}
          </section>
        )}
        <small className="mobile">โหมดทดลอง · บันทึกในเบราว์เซอร์นี้เท่านั้น</small>
      </main>
      <footer>
        {[0, 1, 2].map(nav)}
        <button onClick={() => show("more")}>
          <Orbit />
          เพิ่มเติม
        </button>
      </footer>
      {error && (
        <button
          className="fixed top-2 bg-red-100 p-4 z-50"
          onClick={() => warn("")}
        >
          {error} ×
        </button>
      )}
      {modal && (
        <dialog
          open
          ref={(el) => {
            if (el && !el.matches(":modal")) {
              el.close();
              el.showModal();
            }
          }}
          onCancel={() => show("")}
        >
          <h4>
            {modal === "more" ? "เมนูทั้งหมด" : title}
            <button aria-label="ปิด" onClick={() => show("")}>
              <X />
            </button>
          </h4>
          {modal === "more" && <nav>{tabs.map((_, i) => nav(i))}</nav>}
          {modal === "choose" && (
            <nav>
              {tabs.slice(1).map((t, j) => {
                const I = icons[j + 1];
                return (
                  <button key={t} onClick={() => add(j + 1)}>
                    <I />
                    {t}
                  </button>
                );
              })}
            </nav>
          )}
          {modal === "spaces" && (
            <nav>
              {spaces.map((v, j) => (
                <button key={j} onClick={() => change(j)}>
                  {emoji[v.type]} {v.name}
                  {j === idx && <Check />}
                </button>
              ))}
              <button onClick={() => show("new")}>
                <Plus />
                สร้างพื้นที่ใหม่
              </button>
            </nav>
          )}
          {modal === "members" && (
            <nav>
              <small>โปรไฟล์จำลองในเครื่องเดียวกัน ทุกคนเข้าถึงข้อมูลได้</small>
              {s.people.map((p, j) => (
                <button
                  key={p}
                  onClick={() => {
                    switchTo(j);
                    show("");
                  }}
                >
                  <Users />
                  {p}
                  {j === person && <Check />}
                </button>
              ))}
            </nav>
          )}
          {modal === "new" && (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                const f = new FormData(ev.currentTarget),
                  people = Array.from(
                    new Set(
                      String(f.get("people"))
                        .split(",")
                        .map((p) => p.trim())
                        .filter(Boolean),
                    ),
                  );
                if (!people.length) return warn("กรุณาระบุชื่อสมาชิก");
                if (
                  update([
                    ...spaces,
                    space(
                      String(f.get("name")).trim(),
                      Number(f.get("type")),
                      people,
                    ),
                  ])
                )
                  change(spaces.length);
              }}
            >
              <label>
                ชื่อพื้นที่
                <input name="name" required pattern=".*\S.*" maxLength={50} />
              </label>
              <label>
                ประเภท
                <select name="type">
                  {types.map((t, i) => (
                    <option key={t} value={i}>
                      {emoji[i]} {t}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                ชื่อสมาชิก คั่นด้วยจุลภาค
                <input
                  name="people"
                  defaultValue={me}
                  required
                  placeholder="Bank, Mint"
                />
              </label>
              <button className="primary">สร้างพื้นที่</button>
            </form>
          )}
          {modal === "add" && (
            <form
              onSubmit={async (ev) => {
                ev.preventDefault();
                const f = new FormData(ev.currentTarget),
                  body = String(f.get("body") || ""),
                  file = f.get("pic");
                let pic = "";
                if (file instanceof File && file.size) {
                  try {
                    const img = await createImageBitmap(file),
                      c = document.createElement("canvas"),
                      r = Math.min(1, 1080 / Math.max(img.width, img.height));
                    c.width = img.width * r;
                    c.height = img.height * r;
                    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
                    pic = c.toDataURL("image/jpeg", 0.8);
                    img.close();
                  } catch {
                    return warn("อ่านรูปไม่ได้ กรุณาเลือกรูปใหม่");
                  }
                }
                const entry: Entry = {
                  id: crypto.randomUUID(),
                  k: kind,
                  title: String(f.get("title")).trim(),
                  body: parallel ? "" : body,
                  d: String(f.get("date") || today),
                  by: me,
                  pic,
                  replies: parallel ? { [me]: body } : undefined,
                  amount: Number(f.get("amount")) || undefined,
                };
                if (save({ items: [entry, ...s.items] })) {
                  show("");
                  go(kind);
                }
              }}
            >
              <small>
                {s.name} · {me}
              </small>
              <label>
                หัวข้อ
                <input name="title" required pattern=".*\S.*" maxLength={100} />
              </label>
              {kind === 1 && s.people.length > 1 && (
                <label>
                  <input
                    type="checkbox"
                    checked={parallel}
                    onChange={(ev) => pair(ev.target.checked)}
                  />{" "}
                  เปิดอ่านเมื่อเขียนครบทุกคน
                </label>
              )}
              {kind === 5 && (
                <label>
                  จำนวนเงิน (บาท)
                  <input
                    name="amount"
                    type="number"
                    min=".01"
                    step=".01"
                    required
                  />
                </label>
              )}
              {[1, 2, 3, 5].includes(kind) && (
                <label>
                  {kind === 3 ? "วันที่เปิดอ่าน" : "วันที่"}
                  <input
                    type="date"
                    name="date"
                    required
                    min={kind === 3 ? day(1) : undefined}
                    defaultValue={kind === 3 ? day(1) : today}
                  />
                </label>
              )}
              <label>
                รายละเอียด
                <textarea
                  required={parallel || kind === 3}
                  name="body"
                  rows={3}
                />
              </label>
              {[1, 3].includes(kind) && !parallel && (
                <label>
                  แนบรูปภาพ
                  <input name="pic" type="file" accept="image/*" />
                </label>
              )}
              <button className="primary">บันทึก</button>
            </form>
          )}
          {modal === "detail" && e && (
            <div className="grid gap-4">
              <small>
                {e.by} · {date(e.d)}
              </small>
              {locked(e) ? (
                <p>🔒 เปิดอ่านได้วันที่ {date(e.d)}</p>
              ) : e.replies ? (
                s.people.every((p) => Object.hasOwn(e.replies!, p)) ? (
                  s.people.map((p) => (
                    <p key={p}>
                      <b>{p}</b>
                      <br />
                      {e.replies![p]}
                    </p>
                  ))
                ) : (
                  <>
                    <p>
                      ตอบแล้ว {Object.keys(e.replies).length}/{s.people.length}{" "}
                      คน
                    </p>
                    {!Object.hasOwn(e.replies, me) && (
                      <form
                        onSubmit={(ev) => {
                          ev.preventDefault();
                          edit({
                            ...e,
                            replies: {
                              ...e.replies,
                              [me]: String(
                                new FormData(ev.currentTarget).get("reply"),
                              ),
                            },
                          });
                        }}
                      >
                        <textarea name="reply" required />
                        <button className="primary">ส่งบันทึกของ {me}</button>
                      </form>
                    )}
                  </>
                )
              ) : (
                <>
                  {e.pic && <img src={e.pic} alt={e.title} />}
                  <p>{e.body}</p>
                  {e.amount && <b>฿{e.amount}</b>}
                </>
              )}
              {[2, 4, 6].includes(e.k) && (
                <button
                  className="primary"
                  onClick={() => edit({ ...e, done: !e.done })}
                >
                  {e.done ? "ย้อนสถานะ" : e.k === 4 ? "ใช้คูปอง" : "ทำสำเร็จ"}
                </button>
              )}
              <button
                className="flex gap-2 text-red-500"
                onClick={() => show("delete")}
              >
                <Trash2 />
                ลบรายการ
              </button>
            </div>
          )}
          {modal === "delete" && (
            <button
              className="primary"
              onClick={() => {
                if (save({ items: s.items.filter((i) => i.id !== selected) }))
                  show("");
              }}
            >
              ยืนยันลบ
            </button>
          )}
        </dialog>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
