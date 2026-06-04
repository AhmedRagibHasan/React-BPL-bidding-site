# React BPL Player Bidding Site

A Bangladesh Premier League (BPL) themed cricket player auction app built with React. Users start with a fixed coin balance, browse available players, bid on them, manage their selected squad, and remove players to get coins back. The entire state lives in React — no backend, no database.

🔗 **Live Site:** [http://tricky-thum123b.surge.sh/](http://tricky-thum123b.surge.sh/)

---

## What is this project?

This project was built to practice core React concepts in a real, interactive UI. The challenge was managing multiple pieces of state across parent and child components — available balance, purchased players list, selected/unselected toggle states — all talking to each other correctly without breaking.

---

## Tech Stack

| Technology | What it does in this project |
|---|---|
| **React + Vite** | Component-based UI, fast dev server with HMR |
| **Tailwind CSS** | Utility-first styling — all sizing, spacing, layout done with classes |
| **DaisyUI** | Pre-built Tailwind component library for buttons, cards, loading spinner |
| **React Toastify** | Toast notifications for purchase success, insufficient balance, full squad |
| **useState** | All dynamic data — balance, cart, toggle view — managed with hooks |
| **Suspense + use()** | React 19 data fetching — suspends the component until the player JSON loads |

---

## Component Breakdown

### `App.jsx` — the brain
The root component. Owns all shared state and defines the handler functions that children need. Nothing important lives in child components — they just display and call back up.



State owned here:
├── toggle          → controls Available/Selected view switch
├── availableBalance → coin balance, starts at ৳60,000,000
└── purchasedPlayers → array of bought player objects


Also fires the `fetchPlayers()` promise outside the component so it runs once on load, not on every render — a key React 19 pattern.

```jsx
// Outside the component — runs ONCE when the file loads
const playersPromise = fetchPlayers()

function App() {
    // inside the component — just uses the promise
}
```

---

### `Navbar.jsx` — displays balance
Receives `availableBalance` as a prop and displays it. Updates automatically whenever the parent state changes — no logic of its own.

---

### `AvailablePlayers.jsx` — the player grid
Receives `playersPromise` as a prop and unwraps it using `use()` — a React 19 hook that suspends the component until the data is ready. While loading, `App.jsx` shows the DaisyUI loading spinner via `<Suspense fallback={...}>`.

```jsx
const playerData = use(playersPromise) // suspends until resolved
```

Renders a 3-column responsive grid of `<PlayerCard>` components, passing each player's data and the balance/cart handlers down.

---

### `PlayerCard.jsx` — individual player card
Each card has its own `isSelected` state — independent per card. When "Choose Player" is clicked:

1. Checks if balance is enough — toast if not
2. Checks if squad is already full (6 players) — toast if so
3. Sets `isSelected` to `true` — button disables and changes text
4. Deducts price from `availableBalance` in parent
5. Adds player to `purchasedPlayers` array in parent

```jsx
// Price came as a plain number string in the JSON
const playerPrice = parseInt(playerData.price);

// Immutable state update — spread existing array, add new player
setPurchasedPlayers([...purchasedPlayers, playerData]);
```

---

### `SelectedPlayers.jsx` — the squad view
Shown when the toggle switches to "Selected". Receives `purchasedPlayers` array and `removePlayer` function as props. Maps over the array and renders a `<SelectedCard>` for each.

---

### `SelectedCard.jsx` — individual squad card
Displays player image, name, and role. Has a delete button that calls `removePlayer(player)` — defined in `App.jsx` — which filters the player out of the array and refunds the price back to the balance.

```jsx
// In App.jsx — filter out the removed player and refund coins
const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(
        ply => ply.player_name !== p.player_name
    )
    setPurchasedPlayers(filteredData);
    setAvailableBalance(availableBalance + parseInt(p.price));
}
```

---

## Core React Concepts Practiced

### Lifting state up
`availableBalance` and `purchasedPlayers` both live in `App.jsx` because multiple components need to read or update them. Handler functions are defined at the top and passed down as props.

### Props flow — one direction only

App.jsx
├── Navbar           ← receives availableBalance (read only)
├── AvailablePlayers ← receives balance, cart, handlers
│   └── PlayerCard   ← receives player + handlers, owns isSelected locally
└── SelectedPlayers  ← receives purchasedPlayers + removePlayer
└── SelectedCard ← receives player + removePlayer


### Conditional rendering — toggle view
```jsx
{toggle === true
    ? <AvailablePlayers ... />
    : <SelectedPlayers ... />
}
```

Button styling also conditionally applies the active background:
```jsx
className={`... ${toggle === true ? "bg-[#E7FE29]" : ""}`}
```

### Suspense + use() — React 19 data fetching
The promise is created once outside the component. `<Suspense>` in `App.jsx` catches the suspension and shows a loading spinner. No `useEffect`, no loading state variable needed.

### Immutable state updates
```jsx
// ❌ never do this
purchasedPlayers.push(player)

// ✅ always create a new array
setPurchasedPlayers([...purchasedPlayers, player])
```

### Toast notifications instead of alert()
```jsx
toast("Not Enough Coins!!!");
toast("Can't buy more than 6 players");
toast("player purchased!");
```

---

## Features

- Browse all BPL players with stats, country flag, batting and bowling style
- Buy players using a starting balance of ৳60,000,000
- Balance deducts on purchase, refunds on removal
- Squad capped at 6 players
- Toggle between Available and Selected views
- Each card independently tracks its own selected state
- Toast alerts for all user feedback — no browser alerts

---

## How to Run

```bash
git clone https://github.com/AhmedRagibHasan/React-BPL-bidding-site.git
cd React-BPL-bidding-site
npm install
npm run dev
```

---

## Where This Fits in My Learning Path


This was the most complex React project at this stage — the first time state had to be shared and updated across deeply nested components. Understanding why `removePlayer` had to be defined in `App.jsx` and passed all the way down to `SelectedCard` was the key learning moment.

---

## Status
✅ Completed — deployed on Surge. Multi-component React state management and React 19 Suspense practice.