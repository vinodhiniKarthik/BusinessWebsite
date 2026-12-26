# System Architecture – Vertexa Tech

## 1. Project Overview

Vertexa Tech is a responsive, multi-page business website developed using HTML5, CSS3, and JavaScript.

The website follows a simple frontend architecture with separate HTML pages, shared stylesheets, and reusable JavaScript functionality.

## 2. Technology Architecture

| Technology | Responsibility |
|---|---|
| HTML5 | Defines the structure and content of each page |
| CSS3 | Handles visual styling and layouts |
| Responsive CSS | Supports different screen sizes |
| JavaScript | Implements interactive functionality |
| Git | Tracks project changes |
| GitHub | Hosts the source code |

## 3. Website Structure

The website contains five main pages:

- **Home (`index.html`):** Introduces the company and highlights its services.
- **About (`about.html`):** Presents company information.
- **Services (`services.html`):** Displays the company's service offerings.
- **Contact (`contact.html`):** Provides contact information and a contact form.
- **FAQ (`faq.html`):** Displays frequently asked questions.

## 4. Folder Architecture

```text
BusinessWebsite/
│
├── index.html
├── about.html
├── services.html
├── contact.html
├── faq.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── script.js
│   └── contact.js
│
├── images/
│   └── logo.svg
│
└── docs/
    ├── ARCHITECTURE.md
    ├── TEST-REPORT.md
    └── USER-GUIDE.md
```

## 5. Styling Architecture

The styling is separated into two CSS files:

- `style.css` contains the main website styles.
- `responsive.css` contains responsive layout rules.

Both stylesheets are linked from the HTML pages.

## 6. JavaScript Architecture

### script.js

Handles the following interactive features:

- Mobile navigation menu toggle.
- FAQ accordion interaction.
- Service filtering using data attributes.

### contact.js

Handles contact form functionality:

- Input validation.
- Error message display.
- Submission status updates.
- Optional form service integration through a configured endpoint.

## 7. Contact Form Workflow

1. User enters contact details.
2. JavaScript validates the required fields.
3. Validation errors are displayed when input is invalid.
4. If the endpoint is empty, the form displays a demo-mode message.
5. If a valid endpoint is configured, the form submits using the Fetch API.

## 8. Application Flow

```text
User
  |
  v
HTML Pages
  |
  v
CSS Styling
  |
  v
JavaScript Interactions
  |
  v
User Interface
```

## 9. Storage and Backend

The project is a frontend-only application.

- No database is configured.
- No dedicated backend server is included.
- Contact form delivery requires an external form service endpoint.

## 10. Deployment Architecture

The website is designed for static hosting through GitHub Pages.

The HTML, CSS, JavaScript, and image files are served directly to visitors through the hosting platform.

## 11. Limitations

- Company information is fictional.
- Contact form delivery depends on external service configuration.
- No server-side processing or database functionality is included.

## 12. Future Improvements

- Backend integration.
- Database connectivity.
- Enhanced accessibility.
- Additional interactive functionality.
- Improved performance optimization.

