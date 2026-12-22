<div align="center">

# notia

Keep-style cards for quick notes. A Notion-style editor is on the way.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)

![](https://img.shields.io/badge/_-_-FDF3C5?style=flat-square) ![](https://img.shields.io/badge/_-_-C5EFE4?style=flat-square) ![](https://img.shields.io/badge/_-_-DDD5F7?style=flat-square) ![](https://img.shields.io/badge/_-_-F5D0D8?style=flat-square) ![](https://img.shields.io/badge/_-_-D8EDDA?style=flat-square) ![](https://img.shields.io/badge/_-_-FFFFFF?style=flat-square)

</div>

I wanted the speed of Google Keep with the depth of Notion, on a phone. So far you can write, color, categorize, search, pin and archive notes, and sign in with email. Notes are still stored only on the device. Cloud sync and the block editor come next.

<!-- Add screenshots here: home, editor, archive sidebar -->

| Write | Organize | Find |
|:--|:--|:--|
| Title and body editor | Pin to top | Live search |
| 6 card colors | 4 categories | Category filters |
| Saved on device | Archive and restore | Two-column grid |

## Run it

You need Node.js, a [Supabase](https://supabase.com) project, and Expo Go on your phone.

```bash
git clone https://github.com/devvsin/notia
cd notia
npm install
```

1. Put your Supabase project URL and anon key in `lib/supabase.ts`.
2. Run this in the Supabase SQL editor:

```sql
create table notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  title text,
  body text,
  color text default '#FDF3C5',
  status text default 'none',
  category text default 'Personal',
  is_pinned boolean default false,
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index notes_fts on notes using gin(
  to_tsvector('english', coalesce(title,'') || ' ' || coalesce(body,''))
);

alter table notes enable row level security;

create policy "own notes" on notes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

3. For local testing, you can turn off email confirmation in the Supabase dashboard.
4. Start the app and scan the QR code with Expo Go:

```bash
npx expo start --tunnel
```

**Troubleshooting:** `--tunnel` gets around routers that block phone-to-PC connections. If changes don't show up, add `--clear`.

---

## What's left

- WatermelonDB, then offline-first sync
- Block editor (headings, todos, quotes, callouts)
- Images, app icon, test builds
- Maybe later: AI auto-categorization, dark mode, swipe gestures, widget

---

## Things that bit me

Android's `Modal` wouldn't respect flex sizing, so the archive sidebar is positioned absolutely.

Pinned notes ignored search until I split pinned and unpinned *after* filtering.

`expo-secure-store` crashed on web. The app falls back to `localStorage` there.
