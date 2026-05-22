# TCE Mess Menu Portal
**Thiagarajar College of Engineering, Madurai**
Developed by Sanjay V | 1st Year IT | Roll No: 608932

## How to run
Open `index.html` in any browser. No server or install needed.

## How to update the menu
Edit `data/messMenu.js` — add new date objects to the array.

## How to convert a menu image to data
1. Place your photo in `assets/menu-images/`
2. Set env var: export ANTHROPIC_API_KEY=sk-ant-...
3. Run: node data/menuParser.js assets/menu-images/your-photo.jpg
4. Copy the output and paste into data/messMenu.js
5. Refresh browser — done!

## Tech stack
Plain HTML · CSS · Vanilla JavaScript · Node.js (parser only)
