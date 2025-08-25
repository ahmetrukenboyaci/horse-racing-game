# Horse Racing Game

An interactive horse racing simulator built with modern web technologies. Provides a realistic horse racing experience with real-time animations and comprehensive race management system.

## Preview

![Horse Racing Game Screenshot](./src/assets/images/app-screenshot.png)

## Features

- **Dynamic Horse Generation**: Create horses with random characteristics
- **Multiple Race Rounds**: 6-round racing system with different distances
- **Real-time Animations**: Smooth horse running animations with Vue.js
- **Autoplay Mode**: Automatically start races
- **Score Board**: Detailed race results and rankings
- **Responsive Design**: Interface compatible with different screen sizes

## Technology Stack

### Frontend Framework
- **Vue.js 3.5.13** - Progressive JavaScript framework
- **TypeScript 5.8.3** - For type safety
- **Vite 6.3.5** - Fast development environment and build tool

### State Management
- **Pinia 3.0.3** - Modern state management for Vue 3

### Styling & UI
- **Vue Styled Components 1.13.2** - Component-scoped styling
- **Sass 1.90.0** - CSS preprocessing
- **Moment.js 2.30.1** - Time management

### Development Tools
- **Vue TSC 2.2.8** - TypeScript compiler for Vue
- **Vite Plugin Vue 5.2.3** - Vue single file component support

## Project Structure

```
horse-racing-game/
├── public/                     # Static files
│   └── vite.svg
├── src/
│   ├── components/            # Vue components
│   │   ├── Controls.vue       # Main control panel
│   │   ├── Stadium.vue        # Stadium main container
│   │   ├── HorseAnimation.vue # Horse animation component
│   │   ├── HorseList.vue      # Horse list
│   │   ├── RoundList.vue      # Round list
│   │   ├── ResultCard.vue     # Result cards
│   │   ├── icons/             # SVG icon components
│   │   └── ...
│   ├── composables/           # Vue composition functions
│   │   ├── useDeviceDetect.ts # Device detection
│   │   ├── useDimensions.ts   # Dimension calculations
│   │   ├── useMediaQuery.ts   # Responsive breakpoints
│   │   └── useMetricConverter.ts # Viewport unit converter
│   ├── constants/             # Application constants
│   │   ├── Horses.ts          # Horse names and statuses
│   │   ├── Rounds.ts          # Round configurations
│   │   └── BreakPoint.ts      # Responsive breakpoints
│   ├── stores/                # Pinia stores
│   │   └── race.ts            # Main race state management
│   ├── types/                 # TypeScript type definitions
│   │   ├── horse.ts           # Horse data model
│   │   ├── race.ts            # Race data model
│   │   ├── round.ts           # Round data model
│   │   └── result.ts          # Result data model
│   ├── utils/                 # Utility functions
│   │   └── race.ts            # Race calculation functions
│   ├── assets/images/         # Image files
│   ├── App.vue                # Main application component
│   ├── main.ts                # Application entry point
│   └── style.css              # Global styles
├── index.html                 # Main HTML file
├── package.json               # NPM dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## How to Play

1. **Horse Generation**: Click the "Generate" button to create random horses
2. **Race Scheduling**: Click the "Schedule" button to create a 6-round race program
3. **Start Racing**: Click the "Start" button to begin the races
4. **Auto Mode**: Use the Auto-play checkbox for automatic round transitions
5. **Manual Control**: When auto mode is off, use "Next Round" for manual round progression
6. **Track Results**: View race results and rankings in the right panel

## Installation and Setup

### Requirements
- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ahmetrukenboyaci/horse-racing-game.git
cd horse-racing-game

# Install dependencies
pnpm install
# or
npm install
```

### Development Server

```bash
# Start the development server
pnpm dev
# or
npm run dev
```

The application will open at `http://localhost:5173`.

### Production Build

```bash
# Create production build
pnpm build
# or
npm run build
```

### Preview

```bash
# Preview the build
pnpm preview
# or
npm run preview
```

## Core Components

### State Management (Pinia Store)
- **Race Store**: Main race state, horse list, round management
- **Actions**: Horse generation, round creation, race start/finish
- **Getters**: Filtered horse lists, race status controls

### Core Components
- **Controls.vue**: Main control panel and TV unit design
- **Stadium.vue**: Racing stadium and track display
- **HorseAnimation.vue**: Horse running animations
- **HorseList.vue**: Horse list and information

### Utility Functions
- **Race Utils**: Horse generation, speed calculation, position updates
- **Metric Converter**: Responsive viewport unit conversion
- **Device Detection**: Device type detection

## Design Features

- **Responsive Design**: Mobile and desktop compatibility
- **Styled Components**: Component-scoped CSS-in-JS
- **Custom Animations**: Horse running animations
- **Digital Font**: Retro digital clock style typography

## Racing Algorithm

- **Horse Properties**: Condition, power, motivation factor
- **Speed Calculation**: `condition × motivationFactor × power`
- **Animation Speed**: CSS animation duration based on calculated speed
- **Position Updates**: Real-time updates with 100ms intervals
- **Race Results**: Ranking based on finish time

## Development

This project follows modern Vue.js development principles:
- Composition API usage
- TypeScript type safety
- Modular component structure
- Reactive state management
- Performance optimized animations