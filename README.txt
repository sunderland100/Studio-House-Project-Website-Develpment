SHP DEV — index.html rebuild
============================

UPLOAD LOCATION
---------------
Upload everything inside this folder to the website document root (normally
public_html). Keep the folder names and filenames exactly as supplied.

FILE STRUCTURE
--------------
public_html/
|-- index.html                 Updated homepage
|-- life.html                  Existing linked page, unchanged
|-- donate.html                Existing linked page, unchanged
|-- referral.html              Existing linked page, unchanged
|-- contact.html               Existing linked page, unchanged
|-- volunteering.html          Existing linked page, unchanged
|-- link.html                  Existing linked page, unchanged
|-- testimonial.html           Existing linked page, unchanged
|-- resource.html              Existing linked page, unchanged
|-- legal.html                 Existing linked page, unchanged
|-- robots.txt                 Search-engine crawling rules
|-- sitemap.xml                Homepage sitemap (expand as pages are rebuilt)
|-- css/
|   |-- style.css              Main page styles
|   |-- menu.css               Responsive smooth dropdown menu
|   |-- cards.css              FAQ/show-and-hide card styles
|   `-- parallax.css           Standalone local-browser parallax styles
|-- js/
|   `-- script.js              Menu, cards, reveal animation and scroll-up logic
`-- img/
    |-- studio.ico
    |-- logo.png
    |-- logo_small.png
    |-- project name.png
    |-- pn_small.png
    |-- donate2.png
    |-- donate2_sm.png
    |-- mobile3.png
    |-- mobile.jpg
    |-- loved2.png
    |-- happy.png
    |-- but.jpg
    |-- cosmic.jpg
    |-- thailand.jpg
    |-- brick.jpg
    `-- SHP.png

NOT REQUIRED FOR THIS PAGE
--------------------------
- fonts/ directory
- contact/ directory
- jQuery
- Popper as a separate file
- wow.js or animate.css
- stack.js or menu.js
- the old additional CSS files

NOTES
-----
- Bootstrap is updated to 5.3.8 and loaded from the official jsDelivr CDN.
- Opening index.html directly in a browser will load the local CSS, JavaScript,
  images and parallax backgrounds. An internet connection is needed for the
  Bootstrap and Font Awesome CDN files.
- Only index.html has been rebuilt. The linked HTML pages are included unchanged
  so all menu destinations remain available; they will be modernised one by one.
- The old contact support directory is deliberately excluded. contact.html will
  be rebuilt later using the same simple server-side mail approach used for
  kwrightroofingservices.com.
