# Global Search Modal

A React + TailwindCSS modal for searching tours and locations.

Features:
- Click "Search" button to open the modal.
- Type and optionally select a category: Alle, Motorradreisen, Offroad, Abenteuer.
- Shows results in two sections: Reisen (tours) and Reiseziele (locations).
- Tour: thumbnail, title, subtitle, rating.
- Location: thumbnail, title, subtitle.
- Loading, empty, and error states handled.
- Keyboard: Esc → close.

API:
GET https://www.overcross.com/de/main_search/{query}?category={id|null}
- Returns JSON with tours.data[] and locations.data[].
- Images are absolute URLs in image_id.

Installation:
git clone https://github.com/faresfelhi/Global-Search.git
npm install
npm run dev


Usage:
1. Click "Search".
2. Type and select category.
3. Scroll results .

Author:
Fares Felhi — submitted for Global Search modal test.