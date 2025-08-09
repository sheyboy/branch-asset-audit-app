# Branch Asset Audit App

A React-based application for conducting branch asset audits with photo uploads and progress tracking.

## Features

- **Multi-step audit process**: Manager info → Asset collection → Review & submit
- **Photo compression**: Automatically compresses images to optimize storage
- **IndexedDB storage**: Stores audit data locally with blob support
- **Progress tracking**: Visual progress indicators and completion status
- **Export functionality**: Export audit data as JSON
- **Webhook integration**: Submit data to Google Apps Script or other endpoints

## Asset Types Supported

- High level Building Sign
- Pylon Sign
- ATM Signage
- Welcome Stand
- Mantrap Branding
- 2 in 1 Suggestion box
- Hanging Danglers
- Banking Hall Wall Branding
- Teller Backdrop
- Writing/Signing Tables
- Product Stand
- ATM Divider
- ATM Shield/Side Guard
- ATM Building Signage (24/7)
- Banking Hall Glass Branding

## Technology Stack

- React 18+ with Hooks
- Framer Motion for animations
- Lucide React for icons
- IndexedDB for local storage
- Canvas API for image compression

## Usage

1. **Manager Setup**: Enter manager details and select branch
2. **Asset Collection**: Select asset types and upload photos
3. **Review & Submit**: Review collected assets and submit via webhook or export JSON

## Local Storage

The app uses IndexedDB to store:
- Manager information
- Branch selection
- Uploaded photos (as compressed blobs)
- Audit progress

## Installation

```bash
npm install react framer-motion lucide-react
```

## Components Required

This app requires the following UI components (shadcn/ui or similar):
- Button
- Card (CardContent, CardHeader, CardTitle)
- Input
- Label
- Textarea
- Badge
- Progress
- Separator

## Development

The main component is in `branch_asset_audit_react_app.jsx` and can be integrated into any React application.

## License

MIT License