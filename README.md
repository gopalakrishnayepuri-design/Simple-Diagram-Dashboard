# Diagram Dashboard (React)

A simple **React dashboard application** that allows users to upload a diagram image, view it with zoom controls, and interact with a list of circuit components. Selecting a component highlights its location on the diagram.

This project was built as a **frontend assessment** to demonstrate React fundamentals, UI layout, and component-based architecture.

---

## Features

* Upload diagram images (PNG / JPG)
* Image preview after upload
* Zoom controls (Zoom In, Zoom Out, Reset)
* Sidebar showing detected components
* Highlight selected component
* Highlight overlay on the diagram
* Clean React component structure

---

## Demo UI Layout

Upload Section

| Diagram Viewer | Components |
| -------------- | ---------- |
| Image Display  | Resistor   |
| Zoom Controls  | Capacitor  |
| Highlight Area | Diode      |

```
           | Transistor  
```

---

## Tech Stack

* React (Functional Components)
* React Hooks (useState, useEffect)
* react-zoom-pan-pinch (Zoom functionality)
* JavaScript
* CSS

---

## Project Structure

```
src
│
├── components
│   ├── UploadBox.jsx
│   ├── DiagramViewer.jsx
│   ├── ComponentList.jsx
│
├── pages
│   └── Dashboard.jsx
│
├── services
│   └── api.js
│
├── App.js
└── index.js
```

---

## How It Works

1. The user uploads a diagram image.
2. The diagram is displayed in the **Diagram Viewer**.
3. Zoom controls allow the user to zoom in, zoom out, or reset the view.
4. The **Components panel** displays a list of components from mock API data.
5. When a component is selected:

   * The sidebar item is highlighted.
   * A highlight box appears on the diagram showing the component location.

---

## Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/gopalakrishnayepuri-design/Simple-Diagram-Dashboard.git
```

### 2. Navigate to the project folder

```
cd diagram-dashboard
```

### 3. Install dependencies

```
npm install
```

### 4. Install required libraries

```
npm install axios react-dropzone react-zoom-pan-pinch
```

### 5. Start the development server

```
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## Available Scripts

```
npm start
```

Runs the app in development mode.

```
npm run build
```

Builds the app for production.

```
npm test
```

Launches the test runner.

---

## Future Improvements

* AI-based component detection
* Clickable diagram elements
* Drag-and-drop image upload
* Better responsive design
* Interactive SVG overlays

---

## Author

Developed as part of a **React Frontend Assessment Project**.
