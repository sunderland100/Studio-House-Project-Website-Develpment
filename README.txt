SHP DEV — complete static website
=================================

HOW TO USE IT
-------------
Keep the structure exactly as supplied. Open index.html directly in Safari or
another browser to work offline. When the site is ready, upload everything
inside SHP DEV to the website document root (normally public_html).

FILE STRUCTURE
--------------
public_html/
|-- index.html                 Homepage
|-- life.html                  Studio Life
|-- donate.html                Donations
|-- referral.html              Apply / self-referral
|-- contact.html               Contact details
|-- volunteering.html          Volunteering
|-- link.html                  Recovery links
|-- testimonial.html           Recovery stories
|-- resource.html              Recovery resources
|-- legal.html                 Privacy and GDPR
|-- robots.txt                 Search-engine crawling rules
|-- sitemap.xml                Complete HTML sitemap
|-- css/
|   |-- style.css              Core design and homepage
|   |-- menu.css               Responsive dropdown navigation
|   |-- cards.css              Homepage questions / Big Soothe
|   |-- pages.css              Shared inner-page design
|   `-- parallax.css           Local-browser parallax styles
|-- js/
|   `-- script.js              Menu, questions, reveals and floating actions
`-- img/                       All local website images and icon files

NOT REQUIRED
------------
- Bootstrap
- jQuery
- Popper
- Font Awesome or a fonts directory
- wow.js or animate.css
- the old contact/ directory
- any server process for local design and testing

NOTES
-----
- The full website is responsive without Bootstrap.
- All pages can be opened directly from the hard drive.
- The floating Donate control exists only on index.html and appears after
  2000px of scrolling.
- The telephone action remains in the navigation on every page.
- The volunteering page uses a working email link instead of the obsolete
  contact/ form backend.
- The PayPal donation button loads from PayPal and therefore needs an internet
  connection. The rest of the page layout works offline.
- Before replacing the live site, confirm the final canonical domain and ask
  the organisation to approve the current privacy/GDPR wording.
