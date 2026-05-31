# Healtheezy — GitHub & Vercel (Hızlı Kurulum)

## Sorun neydi?

- GitHub'daki `healtheezy` reposu **boş** (sadece `.gitattributes`).
- Git yanlışlıkla `Healtheezydemo` alt klasöründe oluşturulmuş; asıl kod bir üst klasörde.

## Doğru klasör

```
C:\Users\Admin\Desktop\healtheezy
├── src          ← olmalı
├── messages     ← olmalı
├── public       ← olmalı
└── package.json ← olmalı
```

`Healtheezydemo` alt klasörünü kullanma.

## GitHub Desktop adımları

1. **File → Remove repository** (yanlış `Healtheezydemo` kaydı varsa)
2. **File → Add local repository**
3. Klasör: `C:\Users\Admin\Desktop\healtheezy`
4. "Not a git repository" → **create a repository** → Create
5. Sol panelde `src`, `messages`, `package.json` görünmeli (yüzlerce dosya)
6. Commit message: `Add full Healtheezy app`
7. **Commit to main**
8. **Repository → Repository settings** → Remote URL:
   `https://github.com/aslincesur/healtheezy.git`
9. **Push origin** (gerekirse **Repository → Push** veya üstteki Push)

## Kontrol

https://github.com/aslincesur/healtheezy adresinde `src/app` görünmeli.

## Vercel

- Projeyi seç → **Redeploy**
- Demo: `https://SENIN-LINK.vercel.app/tr`
