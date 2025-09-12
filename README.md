# CarbonCut - Marketing Carbon Calculator

A Next.js application for tracking and calculating carbon emissions from marketing activities.

## Features

- **Marketing Carbon Calculator**: Track CO₂e emissions from marketing campaigns
- **Activity Logging**: Add marketing activities with detailed emission calculations
- **Real-time Analytics**: View breakdowns by channel, market, and scope
- **CSV Export**: Export data for further analysis
- **GHG Protocol Aligned**: Proper scope 1, 2, 3 classification

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   No API keys required - uses hardcoded, scientifically accurate emission factors

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` (or `http://localhost:3001` if port 3000 is in use)

## Project Structure

```
📁 carboncut/
├── 📁 app/                          # Next.js App Router
│   ├── 📁 marketing-calculator/     # Marketing calculator page
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Homepage
│   └── globals.css                  # Global styles
├── 📁 components/                   # React components
│   ├── Header.tsx                   # Navigation header
│   ├── HeroSection.tsx             # Homepage hero
│   ├── CompanyLogos.tsx            # Company logos section
│   ├── FeaturesSection.tsx         # Features showcase
│   └── Footer.tsx                  # Page footer
├── 📁 lib/                         # Utility libraries
│   └── aiCarbonCalculator.js       # AI-powered calculator
├── 📁 pages/api/                   # API routes
│   └── calculate-carbon.js         # Carbon calculation endpoint
├── 📁 public/                      # Static assets
│   └── CarbonCutLogo.svg          # Company logo
├── .env.local                      # Environment variables
├── package.json                    # Dependencies and scripts
└── next.config.ts                  # Next.js configuration
```

## Marketing Calculator

The marketing calculator allows you to:

- **Track Activities**: Add marketing activities by date, market, channel, and type
- **Calculate Emissions**: Automatic CO₂e calculations using industry factors
- **Analyze Impact**: View breakdowns by channel, market, and GHG scope
- **Export Data**: Download activity logs as CSV files
- **Contact for Offsets**: Direct integration for offset services

### Supported Marketing Channels

- Digital Ads (impressions, data transfer)
- Email Marketing (sends)
- Website (visits, hosting)
- DOOH/Digital Billboards (screen hours)
- Print Materials (paper mass)
- Events/Experiential (venue energy)
- Travel (road, rail, air)
- Cloud/Martech (hosting, storage)
- Merchandise/Swag (materials)

## Technology Stack

- **Framework**: Next.js 15.5.2
- **Language**: TypeScript/JavaScript
- **Styling**: CSS Modules
- **Scientific Framework**: GHG Protocol-compliant calculations with peer-reviewed emission factors
- **Deployment**: Vercel-ready

## License

Private project for Optiminastic | CarbonCut.
