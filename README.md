# 🚀 Solana Launchpad

A comprehensive platform for launching tokens and creating bonding curve pools on Solana blockchain, featuring integration with the Netsepio Launchpad API.

## ✨ Features

### 🎯 Token Launch

- **Simple Token Creation**: Launch new tokens with customizable parameters
- **Metadata Support**: Add descriptions, websites, and social media links
- **Logo Upload**: Upload custom token logos
- **Instant Deployment**: Deploy tokens directly on Solana

### 🏊 Pool Launch

- **Bonding Curve Pools**: Create bonding curve pools using the Netsepio API
- **API Integration**: Seamless integration with `https://pool-creation-api.onrender.com/`
- **Config & Pool Creation**: Automatic creation of both config and pool in sequence
- **Transaction Tracking**: Get explorer links for all transactions
- **Fee Management**: Set custom fee claimer addresses

### 📊 Pool Progress Monitoring

- **Real-time Progress**: Check pool progress using config addresses
- **Visual Progress Bars**: See completion percentage at a glance
- **Timestamp Tracking**: Monitor when progress was last updated

### 💱 Token Trading

- **Swap Interface**: Trade between SOL and tokens
- **Buy/Sell Toggle**: Easy switching between buy and sell modes
- **Slippage Control**: Customizable slippage tolerance
- **Price Impact**: Real-time price impact calculations

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Blockchain**: Solana Web3.js, SPL Token
- **Wallet Integration**: Solana Wallet Adapter
- **API**: Netsepio Launchpad API

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Solana wallet (Phantom, Solflare, etc.)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd launchpad
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Usage

### 1. Token Launch

- Connect your Solana wallet
- Fill in token details (name, symbol, supply, decimals)
- Add metadata (description, website, social media)
- Upload a logo (optional)
- Click "Launch Token"

### 2. Pool Creation

- Navigate to "Pool Launch" page
- Fill in pool details (name, symbol, metadata URI)
- Set fee claimer address (optional, defaults to your wallet)
- Set quote threshold (1-100)
- Click "Create Pool"
- Get transaction details and explorer links

### 3. Pool Progress Monitoring

- Use the config address from pool creation
- Enter it in the progress checker
- View real-time progress and completion percentage

### 4. Token Trading

- Navigate to "Swap" page
- Choose buy or sell mode
- Enter amounts and set slippage
- Execute trades

## 🔌 API Integration

### Pool Creation Endpoint

```
POST https://pool-creation-api.onrender.com/api/launchpad/create
```

**Request Body:**

```json
{
  "feeclaimer": "EvA88escD87zrzG7xo8WAM8jW6gJ5uQfeLL8Fj6DUZ2Q",
  "quoteThreshold": 15,
  "poolData": {
    "name": "Test Pool",
    "symbol": "TEST",
    "uri": "https://example.com/metadata.json"
  }
}
```

### Pool Progress Endpoint

```
GET https://pool-creation-api.onrender.com/api/launchpad/info/poolProgression/{configAddress}
```

## 🎨 Customization

### Styling

- Modify `src/app/globals.css` for global styles
- Update component-specific styles in individual component files
- Customize Tailwind configuration in `tailwind.config.js`

### Components

- All components are located in `src/app/components/`
- Each component is self-contained with its own logic and styling
- Easy to modify or extend functionality

## 🔒 Security Features

- **Wallet Authentication**: Required for all blockchain operations
- **Input Validation**: Comprehensive form validation
- **Error Handling**: Graceful error handling with user-friendly messages
- **Transaction Confirmation**: Clear transaction details before execution

## 🌐 Supported Networks

- **Devnet**: For testing and development
- **Testnet**: For staging and testing
- **Mainnet**: For production use

## 📝 Development

### Project Structure

```
launchpad/
├── src/
│   ├── app/
│   │   ├── components/     # React components
│   │   ├── pool-launch/    # Pool creation page
│   │   ├── swap/          # Trading page
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── public/            # Static assets
│   └── styles/            # Global styles
├── package.json           # Dependencies
└── README.md             # This file
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Check the API documentation at the Netsepio endpoint
- Review Solana documentation for blockchain-specific questions

## 🔮 Roadmap

- [ ] Advanced bonding curve types
- [ ] Multi-token pools
- [ ] Analytics dashboard
- [ ] Mobile app
- [ ] Social features
- [ ] Governance integration

---

Built with ❤️ for the Solana ecosystem
