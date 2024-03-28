## Rsense - blunode Setup Steps

### 1. Clone repository

`git clone git@github.com:Rsense-Technology-Solutions-Pvt-Ltd/blunode-rsense-react.git`

### 2. Install libraries with npm

Node version - v18.19.0

`npm install`

### 3. Create .env file

`cp .env.local.sample .env.local`

### 4. Prettier formatting

create `.vscode/settings.json` file in root directory with the following settings:

```
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

### 5. Start Server

`npm run dev`

#### Happy coding!!!
