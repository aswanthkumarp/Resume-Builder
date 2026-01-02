# 📄 Modern React Resume Builder

A powerful, interactive, and beautifully designed resume builder application built with **React**, **Vite**, and **Tailwind CSS**. Create professional resumes in minutes with real-time preview and multiple template options.

![React Resume Builder Banner](https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3)

## ✨ Features

- **🎨 Multiple Templates**: Choose from 4 professionally designed templates:
  - **Modern Professional**: Clean, blue-accented design for tech/corporate.
  - **Classic Executive**: Traditional serif layout for management roles.
  - **Creative Designer**: Vibrant gradient header for creative fields.
  - **Minimalist Clean**: Ultra-simple, high-contrast design.
- **⚡ Real-time Preview**: See changes instantly as you type.
- **🖱️ Drag-and-Drop Skills**: Easily reorder your skills using a chip-based UI.
- **📸 Profile Photo Support**: Toggleable profile photo with automatic conditional rendering.
- **🔗 Smart Links**: Clickable LinkedIn, GitHub, Email, and Phone links.
- **🌑 Dark Mode**: Fully responsive UI with light and dark mode support.
- **📥 PDF Export**: One-click download optimized for A4 printing.

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Lucide Icons](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) (Validation)
- **Interactions**: [@dnd-kit](https://dndkit.com/) (Drag & Drop)
- **Routing**: [React Router](https://reactrouter.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/resume-builder.git
    cd resume-builder
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Start the development server**

    ```bash
    npm run dev
    ```

4.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```bash
src/
├── components/         # Reusable UI components (Button, Input, etc.)
├── context/           # Global state (ResumeContext, ThemeContext)
├── features/
│   ├── form/          # Form components (Personal, Education, Skills)
│   ├── preview/       # Resume preview & template renderers
│   └── selection/     # Template selection UI
├── pages/             # Main page views
└── lib/               # Utilities (cn, etc.)
```

## 📝 Usage

1.  **Select a Template**: Choose a style that fits your career path.
2.  **Fill Details**: Enter your personal info, experience, education, and skills.
3.  **Add Photo**: Optionally upload a professional headshot.
4.  **Customize**: Drag to reorder skills or switch templates on the fly in the preview.
5.  **Download**: Click "Download PDF" to save your resume.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
