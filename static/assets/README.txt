This folder is where you can drop real product photos, factory floor images,
or a custom logo (e.g. logo.svg, hero-factory.jpg) if you want to replace the
built-in inline SVG illustrations and Font Awesome icons used throughout the
UI. Referencing them is a one-line change, e.g.:

  <img src="{{ url_for('static', filename='assets/logo.svg') }}" alt="Logo">

Using inline SVG/icons by default keeps the app dependency-free and fast to
load, with zero broken-image risk for the hackathon demo.
