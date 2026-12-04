# NexaWeb: Creative Digital Agency Website

A complete, responsive, multi section website for a fictional web design and digital marketing agency called **NexaWeb**, built with **HTML5**, **CSS3**, **Bootstrap 5**, **JavaScript**.

NexaWeb is a fictional agency. The statistics, client names, testimonials, team members, prices and contact details are sample content for practice and demonstration.

## Folder Structure

```
nexaweb/
├── index.html
├── css/
│   └── style.css        (design tokens, type scale, all components)
├── js/
│   └── main.js          (animations, filters, popups, forms)
├── images/
│   └── images
└── README.md
```

## Colour Theme

| Purpose            | Hex Code | Used for                                        |
|--------------------|----------|-------------------------------------------------|
| Light              | #E5E5E5  | Hero and alternate section backgrounds          |
| Accent             | #FCA311  | Buttons, highlights, icons, call to action band |
| Navy               | #14213D  | Text, dark sections, cards and icons            |
| Black              | #000000  | Footer                                          |
| White              | #FFFFFF  | Cards and main section backgrounds              |

Orange is used for fills and highlights. Text on light backgrounds stays navy so it remains easy to read.

## Sections

1. Fixed navbar 
2. Hero with a rotating headline word, browser frame mockup 
3. Client logo strip (scrolling marquee)
4. About with illustration and statistics
5. Services with six cards, each opening a details popup 
6. Portfolio with category filter buttons and a project details popup
7. Why Choose Us
8. Process timeline (Discover, Design, Develop, Launch)
9. Pricing with three plans (buttons prefill the contact form)
10. Testimonials carousel
11. Team
12. FAQ accordion
13. Call to action band
14. Contact with service and budget dropdowns, map embed and a validated form that posts to `contact.php`
15. Footer with newsletter form, plus floating WhatsApp and back to top buttons

Wave dividers separate the sections, and content fades in as you scroll. Motion is turned off automatically for visitors who prefer reduced motion.

## Technologies Used

* HTML5
* CSS3 with custom properties (`css/style.css`)
* Bootstrap 5.3 (via CDN): grid, navbar, modals, carousel, accordion, forms
* Bootstrap Icons (via CDN)
* Google Fonts (Poppins)
* JavaScript (`js/main.js`): IntersectionObserver reveal, counters, filters, popups, form handling

## How to Run

1. Download or clone this folder.
2. To see the website only, open `index.html` in any modern browser. The contact form then runs in demo mode and does not store messages.
```

An internet connection is needed on first load so the Bootstrap CDN, Bootstrap Icons CDN, Google Fonts and the map embed can load.

## Customising

* Prices, plans, team members and testimonials are plain HTML in `index.html`.
* Project and service popup text lives in the `projects` and `services` objects at the top of `js/main.js`.
* To change the palette, edit the `--nx-*` variables at the top of `css/style.css`.
* Replace the phone number in the WhatsApp link (`https://wa.me/...`) with a real number.
* The social media links currently point to `#`. Replace them with real profile URLs.

## Responsiveness

* Mobile (under 576px): single column layout, collapsed navbar, no horizontal scrolling
* Tablet (576px to 991px): two column grids
* Desktop (992px and up): full multi column layout with the expanded navbar at 1200px and above

## Accessibility

Skip to content link, visible keyboard focus, labelled form fields, labelled icon buttons, alt text on images, and reduced motion support.

## Author

Built as a student Bootstrap 5 practice project to demonstrate HTML structure, Bootstrap layout and components, custom CSS, JavaScript and PHP.
