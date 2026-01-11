# Instalare frontend (Expo + TypeScript)
cd recipe-finder

1. Dependentele de baza
npm install

2. Navigare
npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack

3. Componente Expo
npx expo install @expo/vector-icons expo-status-bar expo-constants


# Instalare backend (Express + TypeScript + Gemini)
cd server

1. Pachetele principale
npm install express cors dotenv zod @google/generative-ai

2. Pachetele de dezvoltare
npm install -D typescript tsx @types/node @types/express nodemon


# RULARE:
add key to recipe-finder/server/.env

1. Serverul Express
cd server
npx tsx src/server.ts

2. Aplicatia Expo
cd recipe-finder
npx expo start -c
