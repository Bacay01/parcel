# Parcel

**Send, track and deliver anything around your city — in a few taps.**

Parcel is a delivery app front end built for the web: rides, trucks and parcels in one place. It opens with an animated city map, signs you in with a truck-and-clock loader, and lands on a home dashboard with a wallet, a promo card and every delivery service.

<p align="center">
  <img src="docs/screenshots/splash.jpg" width="200" alt="Splash: a rider takes a bend on the city map" />
  <img src="docs/screenshots/login.jpg" width="200" alt="Log in screen with the courier" />
  <img src="docs/screenshots/signing-in.jpg" width="200" alt="Signing in: truck with a ticking clock" />
  <img src="docs/screenshots/home.jpg" width="200" alt="Home dashboard with balance and services" />
</p>

## What's inside

### Splash
- A delivery rider seen from above rides up a road that **bends 45° and straightens again**; the map scrolls under him while he stays centred.
- He **leans into each bend**: handlebar and arms turn a moment before the body follows.
- The map fades softly at every edge, then "Par**cel**" and the tagline fade in.
- The rider is built entirely in code (SVG shapes), with no image files.

### Log in
- The whole page **sharpens out of a blur**, with the Log In button last.
- Email or phone + password, show/hide password, "Keep me signed in", Forgot Password.
- Fields get a navy border and icon when focused; empty fields **shake**.
- Google and Apple buttons, Sign Up, and **Quick Track as Guest**.

### Signing in
- The page blurs behind a **delivery truck with a ticking clock**: two red hands spin, cream speed lines flicker behind it.
- The home page then fades in over the still-blurred login.

### Home
- Greeting with your name (taken from the email you log in with), notifications bell.
- "Find Local Services" search.
- **"Moving day, made simple"** promo card with Book now.
- **Wallet card**: total balance with growth badge, Pay / Top Up / More, income and spending.
- **Services**: Ride, Transit, Car, Truck and Send, popping in one after the other.
- Bottom bar: Home, Orders, Wallet, Account.

## Design

- **Colours:** navy `#14213D` for text and main actions, orange `#F05A1A` for highlights, soft blue washes, and red/orange for the rider and truck.
- **Type:** Plus Jakarta Sans.
- **Motion:** every screen animates in; all motion is built with Motion (Framer Motion) and SVG.
- **Logo:** a small delivery truck with a location pin, drawn in code.

## Built with

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animation
- [Lucide](https://lucide.dev) icons

Front end only: no backend or database. Any email and password logs you in.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On a laptop the app shows inside a phone frame; on a phone it fills the screen.

## Project structure

```
app/
  layout.js         fonts + page shell
  page.js           renders the app
  globals.css       colours and theme
components/
  ParcelApp.js      splash → login → signing in → home, phone frame
  Splash.js         bending road, map and rider animation
  Rider.js          the rider, drawn in SVG
  Login.js          log in screen
  Home.js           home dashboard
  Art.js            logo truck, truck-and-clock loader, parcel boxes
  Photo.js          image with a built-in fallback
  Brands.js         Google and Apple marks
public/photos/      3D illustrations (see Credits)
```

## Author

Built by **Samuel "Bacay" Bakare** — full-stack developer, Ibadan, Nigeria. GitHub: [@Bacay01](https://github.com/Bacay01)

## Credits

- Login illustration: "Delivery courier man in red uniform with parcel box" by felicities, [Designed by Magnific](https://www.magnific.com) — https://www.magnific.com/free-vector/delivery-courier-man-red-uniform-with-parcel-box-safe-delivery-goods-concept-concept_59531828.htm (Magnific free licence, credit required).
- Promo truck (moving.png): "Cute yellow delivery truck carrying package" by xadartstudio, Designed by Magnific — https://www.magnific.com/free-psd/cute-yellow-delivery-truck-carrying-package-3d-render_412670496.htm
- Transit tile (transit.png): "Cute yellow toy bus" by xadartstudio, Designed by Magnific — https://www.magnific.com/free-psd/cute-yellow-toy-bus-3d-render-transportation-vehicle-model_412670421.htm
- Ride tile (ride.png): "Cute delivery man with scooter" by mamewmy, Designed by Magnific — https://www.magnific.com/free-photo/cute-delivery-man-with-scooter-motorcycle-stand-pink-background-carrying-cardboard-boxes-illustration-3d-rendering_23461123.htm
- Car tile (car.png): "Red modern car design" by xadartstudio, Designed by Magnific — https://www.magnific.com/free-psd/red-modern-car-design-compact-vehicle-transportation-innovation_412670546.htm
- Truck tile (truck.png): "3D delivery truck icon" by mamewmy, Designed by Magnific — https://www.magnific.com/free-psd/3d-delivery-truck-icon-shipping-ecommerce_422296847.htm
- Send tile (send.png): "3D parcel box icon with barcode" by mamewmy, Designed by Magnific — https://www.magnific.com/free-psd/3d-parcel-box-icon-with-barcode-handling-symbols_418274464.htm

App concept inspired by a delivery app design by DailyFlutterUI; rebuilt from scratch for the web, with its own artwork.
