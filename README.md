# SDGs Knowledge Hub

Template desain portal web pengetahuan **Sustainable Development Goals (SDGs)**, dibangun dengan React 19 + Vite.

## Fitur

- Header portal dengan navigasi bertingkat
- Carousel 17 tujuan SDGs
- Halaman detail tiap tujuan (target, indikator, konten terkait)
- Modal informasi dan banner kampanye integritas
- Data statis di `src/data/` sehingga mudah diganti

## Struktur

```
src/
├── App.jsx
├── components/   # PortalHeader, GoalsCarousel, GoalDetailView, PortalModals, IntegrityCampaign
├── data/         # sdgsData.js, navigationData.js
└── styles/       # portal.css
```

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil build di folder dist/
```
