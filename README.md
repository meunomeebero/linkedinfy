# Linkedinfy 🤡

A fun platform that transforms any topic into an ironic LinkedIn-style corporate post, full of Americanized jargon and corporate stereotypes.

## 🎯 Features

- **Text transformation**: Converts any topic into hilarious corporate posts
- **Minimalist design**: Inspired by Notion Light with pastel tones
- **Polished interface**: Glassmorphism, subtle shadows, and smooth animations
- **API integration**: Connects with completions API to generate content
- **Copy functionality**: Button to copy generated posts
- **Responsive**: Works perfectly on all devices
- **Keyboard shortcuts**: ⌘ + Enter to quickly generate posts

## 🚀 How to Use

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Run in development**:
   ```bash
   pnpm run dev
   ```

3. **Build for production**:
   ```bash
   pnpm run build
   ```

## 🎨 Design

- **Color palette**: Pastel tones inspired by Notion Light
- **Logo**: Clown emoji (🤡) in a circle with subtle gradient
- **Typography**: System fonts for maximum readability
- **Animations**: Smooth 0.2s transitions
- **States**: Loading skeleton, hover effects, visual feedback

## 🔧 Technologies

- **React 18** with Vite
- **Custom CSS** (no heavy frameworks)
- **Shadcn/UI** for base components
- **Modern JavaScript** (ES6+)

## 📝 Usage Examples

**Input**: "had coffee"
**Output**: Hilarious corporate post with jargon like mindset, networking, brainstorming, budget, deadline, etc.

**Input**: "worked out"
**Output**: Post about how exercising revolutionized business vision

## 🌐 API Integration

The app makes POST requests to:
```
https://beia.shardweb.app/completions
```

With body:
```json
{
  "prompt": "Transform the following topic into an ironic corporate post..."
}
```

Expected response:
```json
{
  "content": "🚀 Generated corporate post..."
}
```

## 🎭 About the Project

Linkedinfy was created to satirize the corporate world and the exaggerated clichés we see on LinkedIn. It's the perfect contrast: serious and professional design for comedic and ironic content!

**Made with 🤡 to satirize the corporate world**
