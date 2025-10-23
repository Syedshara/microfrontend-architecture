# Microfrontend Architecture

A hands-on example of building modular React apps using Webpack Module Federation.

## What This Project Does

This project shows you how to split a large frontend application into smaller, independent pieces. Each piece can be developed and deployed separately, making it easier for multiple teams to work together without stepping on each other's toes.

## How It Works

Think of it like building with LEGO blocks. Instead of one giant application, we have:

- **Container App** (runs on port 3000) - The main app that pulls everything together
- **Header App** (runs on port 3001) - A separate app that provides the header component

The Container app loads the Header component from the Header app at runtime. They're completely independent - you can update the header without touching the container.

## Why Build Apps This Way?

**Team Independence**: Different teams can own different parts of the app. The header team doesn't need to coordinate every change with the container team.

**Faster Deployments**: Update one piece without redeploying everything. Fix a bug in the header? Deploy just the header.

**Less Risk**: A problem in one microfrontend won't break your entire application.

**Flexible Tech Choices**: Each team can use different libraries or even different React versions if needed.

## Project Structure

```
microfrontend-project/
├── container/              # Main app
│   ├── src/
│   │   └── App.js         # Loads the remote Header
│   └── config-overrides.js
│
└── header/                 # Header microfrontend
    ├── src/
    │   └── Header.js      # The header component
    └── config-overrides.js
```

## Getting Started

**What You Need**
- Node.js installed on your computer
- Basic understanding of React

**Run It Locally**

1. Clone this repository:
```bash
git clone https://github.com/syedshara/microfrontend-architecture-demo.git
cd microfrontend-architecture-demo
```
2. Install dependencies for the header app:
```bash
cd header
npm install
PORT=3001 npm start
```
Leave this terminal running. The header app starts on http://localhost:3001

3. Open a new terminal and install dependencies for the container app:
```bash
cd container
npm install
npm start
```
The container app starts on http://localhost:3000

4. Open your browser and go to http://localhost:3000

You'll see the container app displaying the header that's actually being served from a completely different application.

## The Technical Setup

We use **Webpack Module Federation** to make this work. Here's what it does:

**In the Header App**: We tell Webpack to expose the Header component so other apps can use it.

**In the Container App**: We tell Webpack where to find the header app and which component to load.

Both apps share React and React-DOM to avoid loading these libraries twice.

## What You'll Learn

- How to split a frontend app into independent pieces
- How to load components from remote applications at runtime
- How to share dependencies between apps
- How to set up independent development environments

## When Should You Use This?

**Good fit for:**
- Large applications with multiple teams
- Apps where different sections update at different speeds
- Organizations transitioning from a monolithic frontend

**Not a good fit for:**
- Small projects with one team
- Simple applications
- When you need maximum performance (there's some runtime overhead)

## What's Next?

Once you understand the basics, you can:
- Add more microfrontends (footer, sidebar, dashboard)
- Set up shared authentication
- Implement communication between microfrontends
- Deploy to production

## Learn More

- [Webpack Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontends Article](https://martinfowler.com/articles/micro-frontends.html)

## Contributing

Feel free to fork this project and try your own experiments. That's the best way to learn!

---

Built to make microfrontend architecture easy to understand and implement.
