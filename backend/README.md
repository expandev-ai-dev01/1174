# Sistema Financeiro Expandev - Backend API

Backend REST API for Sistema Financeiro Expandev - Financial system for personal credit (CP) and consumer direct credit (CDC).

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: Microsoft SQL Server
- **Architecture**: REST API with multi-tenancy support

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API Version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   └── v1/                 # Version 1 routes
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── config/                 # Configuration
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- SQL Server instance available
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration

4. Run database migrations (when available)

### Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`

### Building for Production

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Health Check

```
GET /health
```

Returns server health status and version information.

### API Versioning

The API uses URL path versioning:
- `/api/v1/` - Current stable version

All endpoints are prefixed with the version number.

## Features

The system supports the following main features:

- Customer management
- Product catalog
- Interest rate tables
- Sales and credit operations
- Payment processing
- Debt renegotiation
- Financial reports and analytics
- Automated collection system
- Mobile-responsive interface support

## Security

- Multi-tenancy architecture with account-based data isolation
- CORS configuration for frontend integration
- Helmet.js for security headers
- Input validation with Zod
- Password hashing with bcrypt

## Testing

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Contributing

This is a private project. Contact the development team for contribution guidelines.

## License

UNLICENSED - Private project