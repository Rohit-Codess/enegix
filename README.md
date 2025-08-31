# Enegix Web Solutions - Showcase Website

A stunning showcase website for **Enegix Web Solutions** featuring 3D animations, interactive product displays, and immersive visual effects. Built with cutting-edge web technologies to demonstrate our expertise in web development and digital solutions.

## 🚀 Features

- **3D Product Showcase** - Interactive 3D models with realistic animations
- **Animated Hero Section** - Eye-catching introduction with particle effects
- **Project Portfolio** - Dynamic showcase of completed projects
- **Services Display** - Interactive presentation of our core offerings
- **Tech Stack Visualization** - Animated display of technologies we use
- **Client Testimonials** - Rotating testimonials with smooth transitions
- **Responsive Design** - Optimized for all devices and screen sizes
- **Performance Optimized** - Fast loading with Next.js optimizations

## 🛠️ Tech Stack

- **Frontend**: Next.js 15.5.2 with TypeScript
- **Styling**: Tailwind CSS 4.0
- **3D Graphics**: Three.js with React Three Fiber
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript

## 🏃‍♂️ Getting Started

1. **Clone the repository**
```bash
git clone https://github.com/your-username/enegix-showcase.git
cd enegix-showcase
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the showcase in action.

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/
│   ├── 3d/                # 3D components and viewers
│   ├── home/              # Home page sections
│   ├── showcase/          # Showcase components
│   └── ui/                # Reusable UI components
├── data/                  # Static data and content
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

## 🎨 Customization

### Adding New Projects
Edit `src/data/showcase.ts` to add your projects:

```typescript
export const showcaseProjects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Project description",
    category: "Web Development",
    // ... other properties
  }
];
```

### Modifying Services
Update `src/data/products.ts` to customize services and offerings.

### Styling
All styles are managed through Tailwind CSS. Customize the design by modifying classes or extending the Tailwind configuration.

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy on Vercel
The easiest way to deploy is using [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Other Deployment Options
- **Netlify**: Direct GitHub integration
- **AWS**: Using AWS Amplify
- **Docker**: Containerized deployment

## 📝 Environment Variables

Create a `.env.local` file for any environment-specific configurations:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Enegix Web Solutions**
- Website: [https://enegix.com](https://enegix.com)
- Email: contact@enegix.com
- LinkedIn: [Enegix Web Solutions](https://linkedin.com/company/enegix)

---

Built with ❤️ by the Enegix Web Solutions team
